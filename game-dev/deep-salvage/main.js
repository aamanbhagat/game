// Deep Salvage: an original 3D salvage-diving game. Drop from the boat over a seeded
// reef or trench, find valuables in wrecks and caves, and bring them up before your air
// runs out. Made by Shortlist. The wrecks' ships, wreckage, chests, boulders, reef plants
// and the dive boat are Kenney models (CC0, models.glb); everything else is made in code.
import * as THREE from 'three';
import { U, causticTexture, createRays, createSnow, createBubbles, createGlints, createSurface, createPost } from './gfx.js';
import { generateSite, fingerprint, siteDef, RATING, ZONES, zoneOf } from './site.js';
import { buildSiteMeshes, MATS } from './sitemesh.js';
import { createCreatures } from './creatures.js';
import { createAudio } from './audio.js';
import { buildDiver, buildBoat, ITEMS } from './models.js';
import { clamp, lerp, damp, sstep, TAU } from './util.js';
import { loadKit } from '../shared/kenney.js';

// ---------------------------------------------------------------- G: storage, speech, pausing, ready
const SLUG = 'deep-salvage', SL = window.SL, $ = (s) => document.querySelector(s);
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

// ---------------------------------------------------------------- tuning
const UPG = {
  tank: { name: 'Bigger tank', max: 4, cost: [120, 300, 640, 1150], desc: (l) => `Holds ${100 + l * 30}% air` },
  fins: { name: 'Long fins', max: 3, cost: [100, 260, 560], desc: (l) => `Swim ${Math.round(l * 14)}% faster, kick harder for less air` },
  bag: { name: 'Salvage bag', max: 3, cost: [110, 290, 620], desc: (l) => `Carries ${BAG[l]} kg` },
  lamp: { name: 'Brighter lamp', max: 3, cost: [90, 240, 500], desc: (l) => `Beam reaches ${LAMP[l].d} m` },
  flares: { name: 'Flare pouch', max: 3, cost: [80, 200, 420], desc: (l) => `${1 + l} flare${l ? 's' : ''} each dive` },
  crowbar: { name: 'Crowbar', max: 2, cost: [150, 420], desc: (l) => (l === 0 ? 'Opens sealed chests' : l === 1 ? 'Opens chests (steel bar pries twice as fast)' : 'Steel bar: pries chests fast') },
  depth: { name: 'Depth rating', max: 3, cost: [220, 620, 1350], desc: (l) => `Safe to ${RATING[l]} m` },
};
const BAG = [12, 18, 25, 34];
const LAMP = [{ i: 30, d: 24, a: 0.46 }, { i: 40, d: 30, a: 0.52 }, { i: 52, d: 36, a: 0.57 }, { i: 66, d: 42, a: 0.62 }];
const UNLOCK = (i) => (i < 5 ? [0, 250, 800, 1800, 3200][i] : 3200 + (i - 4) * 1800);
const PLACES = [['ship', 'Sailing ship wreck'], ['freighter', 'Freighter wreck'], ['plane', 'Sunken airplane'], ['ruins', 'Drowned ruins'], ['cavern', 'Glowing cavern'], ['garden', 'Sunken garden'], ['arch', 'Eel arch'], ['trench', 'The trench'], ['vent', 'Bubble vent'], ['pocket', 'Air pocket']];
const CREATURES = [['fish', 'Silverside shoal', 'Harmless. Scatters when you swim close.'], ['jelly', 'Lantern jelly', 'Drifts and pulses. Stings if you touch its threads.'], ['eel', 'Reef moray', 'Lives in holes. Coils back, then lunges at divers in front.'], ['lantern', 'Old Lantern', 'Hunts the trench by light. A flare draws it away.']];

// ---------------------------------------------------------------- renderer and scene
const canvas = $('#cv');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; G.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.info.autoReset = false;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x13607a, 0.024);
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 400);
const hemi = new THREE.HemisphereLight(0x9fe8ff, 0x1a3a40, 1.6); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xd8fff8, 2); sun.position.set(0.3, 1, 0.2); scene.add(sun, sun.target);
const lamp = new THREE.SpotLight(0xfff2d6, 30, 24, 0.5, 0.5, 1); lamp.shadow.bias = -0.0006; lamp.shadow.normalBias = 0.03; lamp.shadow.camera.near = 0.3; scene.add(lamp, lamp.target);
const flareLight = new THREE.PointLight(0xff4a3a, 0, 30, 1); scene.add(flareLight);
U.uCaus.value = causticTexture();

const audio = createAudio(G.store), sfx = audio.sfx;
const rays = createRays(scene, 16), snow = createSnow(scene, 1800), bubbles = createBubbles(scene, 320), glints = createGlints(scene, 96), surface = createSurface(scene);
const post = createPost(renderer);
const creatures = createCreatures(scene);
let kit = null; // the Kenney models, once loaded
const boat = new THREE.Group(); boat.position.set(0, 0, 0); scene.add(boat);
const diver = buildDiver(); scene.add(diver.root); diver.root.visible = false;
// a soft, additive cone that reads as the lamp beam in murky water
const beamGeo = new THREE.ConeGeometry(2.6, 11, 18, 1, true); beamGeo.translate(0, -5.5, 0); beamGeo.rotateX(-Math.PI / 2);
const beam = new THREE.Mesh(beamGeo, new THREE.ShaderMaterial({
  uniforms: { uStr: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  vertexShader: 'varying float vL; varying vec3 vN, vV; void main(){ vL = clamp(position.z / 11.0, 0.0, 1.0); vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
  fragmentShader: 'uniform float uStr; varying float vL; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(vN, vV)), 1.6); float a = pow(1.0 - vL, 1.8) * smoothstep(0.0, 0.08, vL) * f * uStr; gl_FragColor = vec4(vec3(1.0, 0.95, 0.82) * a * 0.13, 1.0); }',
}));
beam.frustumCulled = false; beam.renderOrder = 9; scene.add(beam);
// flares: a pool of small burning sticks with a glow sprite
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,200,180,.6)'); g.addColorStop(1, 'rgba(255,80,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const flarePool = [];
for (let i = 0; i < 4; i++) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 6), new THREE.MeshBasicMaterial({ color: 0xff5040 }));
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff6050, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.set(1.3, 1.3, 1); m.add(s);
  m.visible = false; scene.add(m); flarePool.push({ m, s, p: m.position, v: new THREE.Vector3(), life: 0, rest: false });
}

// ---------------------------------------------------------------- quality
const QUAL = [
  { pr: 2, shadow: 1024, post: true, msaa: 4, snow: 1800, dens: 1, rays: 16, fish: 1, bub: 320 },
  { pr: 1.5, shadow: 512, post: true, msaa: 0, snow: 1100, dens: 0.75, rays: 12, fish: 0.8, bub: 240 },
  { pr: 1, shadow: 0, post: false, msaa: 0, snow: 600, dens: 0.5, rays: 8, fish: 0.65, bub: 160 },
  { pr: 0.75, shadow: 0, post: false, msaa: 0, snow: 300, dens: 0.3, rays: 5, fish: 0.5, bub: 100 },
];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 3) : G.coarse ? 2 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() {
  const Q = QUAL[quality];
  pxRatio = Q.pr < 1 ? Q.pr : Math.min(devicePixelRatio || 1, Q.pr);
  renderer.setPixelRatio(pxRatio);
  const sh = Q.shadow > 0;
  if (lamp.castShadow !== sh) lamp.castShadow = sh;
  if (sh && lamp.shadow.mapSize.x !== Q.shadow) { lamp.shadow.mapSize.set(Q.shadow, Q.shadow); if (lamp.shadow.map) { lamp.shadow.map.dispose(); lamp.shadow.map = null; } }
  post.configure(Q.post, Q.msaa);
  snow.setCount(Q.snow); rays.setCount(Q.rays); bubbles.setCap(Q.bub);
  if (siteMesh) { siteMesh.setDensity(Q.dens); siteMesh.setShadows(sh); }
  creatures.fishMesh.count = Math.min(creatures.counts.fish, Math.round(creatures.counts.fish * Q.fish));
  resize();
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  post.setSize(w * pxRatio, h * pxRatio);
  camera.aspect = w / h; camera.fov = w / h < 0.8 ? 74 : 62; camera.updateProjectionMatrix();
  snow.px = pxRatio; bubbles.mat.uniforms.uPx.value = pxRatio; glints.mat.uniforms.uPx.value = pxRatio;
}
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------------------------------------------------------- persistent progress
const BASE_SEED = Number(qs.get('seed')) || 20261202;
const save = {
  bank: G.store.get('bank', 0) | 0, earned: G.store.get('earned', 0) | 0,
  up: Object.assign({ tank: 0, fins: 0, bag: 0, lamp: 0, flares: 0, crowbar: 0, depth: 0 }, G.store.get('up', {})),
  site: G.store.get('site', 0) | 0, mode: G.store.get('mode', 'expedition') === 'calm' ? 'calm' : 'expedition',
  taken: G.store.get('taken', {}), codex: Object.assign({ places: {}, items: {}, creatures: {} }, G.store.get('codex', {})), dives: G.store.get('dives', 0) | 0, best: G.store.get('best', 0) | 0,
};
function persist() { for (const k of ['bank', 'earned', 'up', 'site', 'mode', 'taken', 'codex', 'dives', 'best']) G.store.set(k, save[k]); }
const unlockedMax = () => { let i = 0; while (save.earned >= UNLOCK(i + 1)) i++; return i; };
save.site = clamp(save.site, 0, unlockedMax());

// ---------------------------------------------------------------- the site
let site = null, siteMesh = null, siteIdx = -1;
function loadSite(i) {
  if (siteMesh) { siteMesh.dispose(); siteMesh = null; }
  creatures.clear();
  site = generateSite(i, BASE_SEED); siteIdx = i;
  const taken = new Set(save.taken[i] || []);
  for (const it of site.items) if (taken.has(it.id)) it.taken = true;
  siteMesh = buildSiteMeshes(site, kit); scene.add(siteMesh.group);
  boat.rotation.y = Math.atan2(-site.az, site.ax);
  for (const it of site.items) if (it.taken) siteMesh.hideItem(it.id);
  glints.set(site.items);
  creatures.spawn(site, { hostile: state === 'dive' && save.mode !== 'calm', fishK: 1 });
  applyQuality(); rays.reset();
  for (const pk of site.pockets) pk.left = 45;
  for (const v of site.vents) v.left = 25;
}

// ---------------------------------------------------------------- dive state
let state = 'title', time = 0;
const D = { pos: new THREE.Vector3(1.5, -1.2, -2), vel: new THREE.Vector3(), yaw: Math.PI, pitch: 0, kick: 0, r: 0.42 };
const cam = { yaw: Math.PI, pitch: -0.22, dist: 4.6, pos: new THREE.Vector3(), init: false, dragT: 9 };
let dv = null; // the current dive
function newDive() {
  const cap = 100 * (1 + save.up.tank * 0.3);
  return {
    t: 0, air: cap, cap, bag: [], banked: [], bankedValue: 0, flares: 1 + save.up.flares, lampOn: true, maxDepth: 0, newCodex: 0,
    hurt: 0, stun: 0, pry: null, breath: 0, lowBeep: 0, pressT: 0, reason: '', endT: 0, currentT: 0, discovered: new Set(), msgT: 0,
    calm: save.mode === 'calm', rating: RATING[save.up.depth], bagCap: BAG[save.up.bag], speed: 2.6 * (1 + save.up.fins * 0.14), unlockedBefore: unlockedMax(),
  };
}
const bagKg = () => dv.bag.reduce((s, it) => s + it.kg, 0);
const bagValue = () => dv.bag.reduce((s, it) => s + it.value, 0);

function startDive() {
  if (G.paused && !G.has('user')) return;
  state = 'dive'; dv = newDive(); save.dives++; persist();
  loadSite(save.site);
  D.pos.set(site.ax * 6.5, -4.2, site.az * 6.5); D.vel.set(site.ax * 0.8, -0.5, site.az * 0.8); D.yaw = Math.atan2(site.ax, site.az); D.pitch = 0;
  cam.yaw = D.yaw; cam.pitch = -0.62; cam.init = false;
  diver.root.visible = true; for (const f of flarePool) { f.life = 0; f.m.visible = false; }
  bubbles.clear(); bubbles.emit(D.pos.x, D.pos.y, D.pos.z, 30, 1.2, 0.07, 1.2);
  showUI(); audio.unlock(); sfx.splash(); clearToasts();
  toast(site.name, save.dives <= 1 ? 'Hold Shift or Down to dive · follow the glints' : `Site ${siteIdx + 1} · ${dv.calm ? 'Calm Dive' : 'Expedition'}`);
  G.say(`Diving at ${site.name}. Air full.`);
  setupTouch(); loop(); canvas.focus({ preventScroll: true });
}
function endDive(reason) {
  if (state !== 'dive') return;
  dv.reason = reason; state = 'ending'; dv.endT = 0;
  if (reason === 'blackout') { sfx.blackout(); toast('Out of air', 'The crew hauls you up'); }
  else if (reason === 'aboard') { bankBag('boat'); toast('All aboard', 'Haul sold at the dock'); sfx.bank(); }
  else if (reason === 'quit') toast('Surfacing', 'The crew pulls you up');
}
function finishDive() {
  state = 'debrief';
  const lost = dv.reason === 'blackout' || dv.reason === 'quit' ? dv.bag.slice() : [];
  if (lost.length) dv.bag.length = 0;
  save.bank += dv.bankedValue; save.earned += dv.bankedValue; save.best = Math.max(save.best, dv.bankedValue);
  const before = save.taken[siteIdx] || [];
  save.taken[siteIdx] = [...new Set([...before, ...dv.banked.map((it) => it.id)])];
  persist();
  $('#dbTitle').textContent = dv.reason === 'blackout' ? 'Blacked out' : 'Dive complete';
  $('#dbValue').textContent = '+' + dv.bankedValue.toLocaleString('en');
  $('#dbSub').textContent = dv.reason === 'quit' ? (lost.length ? `You surfaced early and left ${lost.length} item${lost.length > 1 ? 's' : ''} behind.` : 'You surfaced early.') : dv.reason === 'blackout' ? (lost.length ? `Your bag sank with ${lost.length} item${lost.length > 1 ? 's' : ''}. Anything sent up from a buoy is safe.` : 'Nothing was lost: your bag was empty.') : dv.bankedValue ? 'The salvage yard paid in full.' : 'Nothing brought up this time.';
  $('#dbSub').classList.toggle('bad', dv.reason === 'blackout');
  $('#dbItems').textContent = dv.banked.length;
  $('#dbDepth').textContent = Math.round(dv.maxDepth) + ' m';
  $('#dbTime').textContent = `${Math.floor(dv.t / 60)}:${String(Math.floor(dv.t % 60)).padStart(2, '0')}`;
  $('#dbNew').textContent = dv.newCodex;
  const fl = $('#dbFinds'); fl.replaceChildren();
  const tally = (list, cls) => { const m = new Map(); for (const it of list) m.set(it.kind, (m.get(it.kind) || 0) + 1); for (const [k, n] of m) { const li = document.createElement('li'); li.textContent = `${ITEMS[k].name}${n > 1 ? ' ×' + n : ''}`; if (cls) li.className = cls; fl.append(li); } };
  tally(dv.banked); tally(lost, 'lost');
  const um = unlockedMax(), nu = $('#dbUnlock');
  nu.hidden = !(um > dv.unlockedBefore);
  if (um > dv.unlockedBefore) nu.textContent = `New dive site: ${siteDef(um).name}`;
  diver.root.visible = false; showUI(); $('#again').focus({ preventScroll: true });
  G.say(`${$('#dbTitle').textContent}. You earned ${dv.bankedValue} marks.`);
}

// ---------------------------------------------------------------- toasts, prompts
const toastEl = $('#toast'); let toastT = 0, toastQ = [];
function toast(text, sub = '') { toastQ.push([text, sub]); if (toastQ.length > 3) toastQ.shift(); }
function clearToasts() { toastQ.length = 0; toastT = 0; toastEl.classList.remove('on'); }
function updateToast(dt) {
  toastT -= dt;
  if (toastT <= 0 && toastQ.length) { const [t, s] = toastQ.shift(); toastEl.innerHTML = ''; toastEl.append(t); if (s) { const sm = document.createElement('small'); sm.textContent = s; toastEl.append(sm); } toastEl.classList.add('on'); toastT = 2.6; }
  else if (toastT <= 0.35 && toastEl.classList.contains('on') && !toastQ.length) toastEl.classList.remove('on');
  else if (toastT <= 0 && toastEl.classList.contains('on')) toastEl.classList.remove('on');
}
function discover(group, key, label, sub) {
  const book = save.codex[group]; if (book[key]) return false;
  book[key] = label; persist(); if (dv) dv.newCodex++;
  toast(label, sub || 'Added to the codex'); sfx.discover(); G.say(`Discovered: ${label}`);
  return true;
}

// ---------------------------------------------------------------- input
const keys = { f: 0, b: 0, l: 0, r: 0, up: 0, down: 0, sprint: 0 };
const KEYMAP = { w: 'f', W: 'f', ArrowUp: 'f', s: 'b', S: 'b', ArrowDown: 'b', a: 'l', A: 'l', ArrowLeft: 'l', d: 'r', D: 'r', ArrowRight: 'r', ' ': 'up', Shift: 'down', c: 'down', C: 'down', r: 'sprint', R: 'sprint' };
const edge = { act: 0, flare: 0, lamp: 0 };
const stick = { active: false, id: -1, bx: 0, by: 0, x: 0, y: 0, full: 0 };
const look = { id: -1, x: 0, y: 0, mouse: false };
const touchHold = { up: 0, down: 0 };
let touchUI = G.coarse, scripted = null, pad = { x: 0, y: 0, lx: 0, ly: 0, up: 0, down: 0, sprint: 0, prev: [] };

function pollPad() {
  pad.x = pad.y = pad.lx = pad.ly = pad.up = pad.down = pad.sprint = 0;
  const gp = navigator.getGamepads ? [...navigator.getGamepads()].find((g) => g && g.connected) : null; if (!gp) return;
  const dz = (v) => (Math.abs(v) < 0.15 ? 0 : v), b = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
  pad.x = dz(gp.axes[0] || 0); pad.y = dz(gp.axes[1] || 0); pad.lx = dz(gp.axes[2] || 0); pad.ly = dz(gp.axes[3] || 0);
  pad.up = b(0) ? 1 : 0; pad.down = b(1) || b(6) ? 1 : 0; pad.sprint = b(5) || b(7) ? 1 : 0;
  const was = (i) => !!pad.prev[i];
  if (b(2) && !was(2)) edge.act = 1; if (b(3) && !was(3)) edge.flare = 1; if (b(4) && !was(4)) edge.lamp = 1;
  if (b(9) && !was(9)) { if (state === 'dive') userPause(); }
  pad.prev = gp.buttons.map((x) => x.pressed);
}

// ---------------------------------------------------------------- update
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _f = new THREE.Vector3(), _r = new THREE.Vector3(), _h = new THREE.Vector3();
const FOG = [[0, 0x217c94], [12, 0x135a70], [28, 0x0a3349], [52, 0x05192a], [85, 0x020a14], [130, 0x010409]].map(([d, c]) => [d, new THREE.Color(c)]);
const fogCol = new THREE.Color();
function fogAt(d, out) { for (let i = 1; i < FOG.length; i++) if (d < FOG[i][0] || i === FOG.length - 1) { const t = clamp((d - FOG[i - 1][0]) / (FOG[i][0] - FOG[i - 1][0]), 0, 1); return out.copy(FOG[i - 1][1]).lerp(FOG[i][1], t); } return out; }
let caveK = 0, hurtFx = 0, interact = null, lastPromptKey = '';

function camForward(out) { const cp = Math.cos(cam.pitch); return out.set(Math.sin(cam.yaw) * cp, Math.sin(cam.pitch), Math.cos(cam.yaw) * cp); }

function update(dt) {
  time += dt; U.uTime.value = time;
  if (state === 'dive' || state === 'ending') updateDive(dt);
  else updateTitleCam(dt);
  // creatures always move; they only act on the diver during a dive
  if (site) {
    const fl = flarePool.filter((f) => f.life > 0);
    const ev = creatures.update(dt, { site, diver: state === 'dive' ? D.pos : _h.set(0, 50, 0), dvel: D.vel, lamp: dv ? dv.lampOn : true, flares: fl });
    if (state === 'dive') for (const e of ev) onCreatureEvent(e);
  }
  updateFx(dt);
  updateToast(dt);
}

function updateTitleCam(dt) {
  if (!site) return;
  const f = site.feats.find((x) => x.kind !== 'buoy' && x.kind !== 'vent' && x.kind !== 'eelrock') || { x: 0, z: 0, bed: -15 };
  const a = time * 0.045 + 0.6, R = camera.aspect < 1 ? 25 : 17;
  camera.position.set(f.x + Math.cos(a) * R, Math.min(-1, f.bed + 7 + Math.sin(time * 0.1) * 1.2), f.z + Math.sin(a) * R);
  camera.lookAt(f.x, f.bed + 2.2, f.z);
  lamp.intensity = 0; beam.material.uniforms.uStr.value = 0; caveK = 0;
}

function updateDive(dt) {
  dv.t += dt;
  const dead = state === 'ending';
  // --- input to a swim direction
  let ix = 0, iz = 0, iu = 0, sprint = 0, wdir = null;
  if (scripted) {
    if (scripted.dir) wdir = _w.set(scripted.dir[0], scripted.dir[1], scripted.dir[2]);
    ix = scripted.x || 0; iz = scripted.z || 0; iu = scripted.u || 0; sprint = scripted.sprint ? 1 : 0;
    if (scripted.act) edge.act = 1; if (scripted.flare) edge.flare = 1; if (scripted.lamp) edge.lamp = 1;
  } else {
    pollPad();
    ix = keys.r - keys.l + stick.x + pad.x; iz = keys.f - keys.b - stick.y - pad.y; iu = keys.up - keys.down + touchHold.up - touchHold.down + pad.up - pad.down;
    sprint = keys.sprint || pad.sprint || stick.full > 0.25 ? 1 : 0;
    if (pad.lx || pad.ly) { cam.yaw -= pad.lx * 2.4 * dt; cam.pitch = clamp(cam.pitch - pad.ly * 1.8 * dt, -1.25, 1.0); cam.dragT = 0; }
  }
  if (dead) { ix = iz = iu = 0; sprint = 0; wdir = null; }
  camForward(_f);
  const fwd = _v.set(Math.sin(cam.yaw) * Math.cos(cam.pitch + 0.28), Math.sin(cam.pitch + 0.28), Math.cos(cam.yaw) * Math.cos(cam.pitch + 0.28));
  _r.set(-Math.cos(cam.yaw), 0, Math.sin(cam.yaw));
  const want = wdir ? wdir.clone() : new THREE.Vector3().addScaledVector(fwd, clamp(iz, -1, 1)).addScaledVector(_r, clamp(ix, -1, 1));
  want.y += clamp(iu, -1, 1);
  const wl = want.length(); if (wl > 1) want.divideScalar(wl);
  const moving = wl > 0.05;
  const kg = bagKg(), load = kg / dv.bagCap;
  let spd = dv.speed * (1 - load * 0.3) * (sprint && moving ? 1.65 : 1) * (dv.stun > 0 ? 0.45 : 1);
  dv.stun -= dt;
  // keyboard-only players: swimming forward slowly turns the camera toward where the diver heads
  cam.dragT += dt;
  if (!scripted && moving && cam.dragT > 1.2 && Math.abs(ix) > 0.1 && iz > 0.1) cam.yaw += -Math.sign(ix) * Math.min(Math.abs(ix), 1) * 0.9 * dt;
  // --- physics: water drag, slight negative buoyancy from the load
  const k = moving ? 2.4 : 1.5;
  D.vel.x = damp(D.vel.x, want.x * spd, k, dt); D.vel.y = damp(D.vel.y, want.y * spd, k, dt); D.vel.z = damp(D.vel.z, want.z * spd, k, dt);
  D.vel.y -= load * 0.35 * dt;
  if (dead) D.vel.y += (dv.reason === 'blackout' ? 1.2 : 2) * dt;
  D.pos.addScaledVector(D.vel, dt);
  site.collide(D.pos, D.r, D.vel);
  if (D.pos.y > -0.55) { D.pos.y = -0.55; if (D.vel.y > 0) D.vel.y = 0; }
  // the site boundary: a current pushes you back
  const rx = D.pos.x - site.cx, rz = D.pos.z - site.cz, rr = Math.hypot(rx, rz), lim = site.R * 0.93;
  if (rr > lim) { const pushK = (rr - lim) * 1.5; D.vel.x -= (rx / rr) * pushK * dt * 4; D.vel.z -= (rz / rr) * pushK * dt * 4; if (rr > lim + 6) { D.pos.x = site.cx + (rx / rr) * (lim + 6); D.pos.z = site.cz + (rz / rr) * (lim + 6); } if ((dv.currentT -= dt) <= 0) { toast('Strong current', 'Turn back toward the site'); dv.currentT = 6; } }
  const depth = -D.pos.y; dv.maxDepth = Math.max(dv.maxDepth, depth);
  // --- air
  const over = depth > dv.rating;
  const drain = 0.55 * (1 + depth / 30) * (sprint && moving ? 1.9 - save.up.fins * 0.2 : 1) * (dv.calm ? 0.6 : 1) * (over ? 3.5 : 1);
  if (!dead) dv.air -= drain * dt;
  if (over && !dead) { dv.pressT -= dt; if (dv.pressT <= 0) { sfx.pressure(); dv.pressT = 1.6; if (dv.msgT <= 0) { toast('Too deep for your suit', `Rated to ${dv.rating} m · climb up`); dv.msgT = 7; } } }
  dv.msgT -= dt;
  let breathing = null;
  for (const pk of site.pockets) if (Math.hypot(D.pos.x - pk.x, D.pos.z - pk.z) < pk.r && D.pos.y > pk.y - 1.1) breathing = pk;
  if (breathing && !dead) {
    discover('places', 'pocket', 'Air pocket', 'Breathe here to top up your tank');
    if (breathing.left > 0 && dv.air < dv.cap) { const a = Math.min(breathing.left, 20 * dt, dv.cap - dv.air); dv.air += a; breathing.left -= a; sfx.refill(); if (breathing.left <= 0) toast('Pocket spent', 'The trapped air is gone'); }
  }
  for (const v of site.vents) {
    v.left = Math.min(25, v.left + dt * 0.8);
    const hd = Math.hypot(D.pos.x - v.x, D.pos.z - v.z);
    if (hd < 5 && D.pos.y > v.y - 1) discover('places', 'vent', 'Bubble vent', 'Swim into the stream for a little air');
    if (!dead && hd < 1.7 && D.pos.y > v.y - 1 && D.pos.y < v.y + 9 && v.left > 1 && dv.air < dv.cap) { const a = Math.min(v.left, 7 * dt, dv.cap - dv.air); dv.air += a; v.left -= a; if (Math.random() < 0.05) sfx.refill(); }
  }
  if (!dead && dv.air / dv.cap < 0.25) { dv.lowBeep -= dt; if (dv.lowBeep <= 0) { sfx.lowAir(); dv.lowBeep = dv.air / dv.cap < 0.1 ? 0.8 : 1.6; } }
  if (!dead && dv.air <= 0) { dv.air = 0; endDive('blackout'); }
  // --- breathing: inhale, then a burst of bubbles from the regulator
  dv.breath += dt * (sprint && moving ? 1.5 : 1) * (1 + depth / 120);
  if (!dead && dv.breath > 3.4) { dv.breath = 0; sfx.inhale(); setTimeout(() => { if (state === 'dive') { sfx.exhale(depth); bubbles.emit(D.pos.x + Math.sin(D.yaw) * 0.55, D.pos.y + 0.25, D.pos.z + Math.cos(D.yaw) * 0.55, 9, 0.12, 0.045); } }, 1300); }
  // --- tools
  if (edge.lamp) { edge.lamp = 0; if (!dead) { dv.lampOn = !dv.lampOn; sfx.lamp(); G.say(dv.lampOn ? 'Lamp on' : 'Lamp off'); } }
  if (edge.flare) { edge.flare = 0; if (!dead) throwFlare(); }
  // --- interaction
  interact = dead ? null : findInteract();
  if (edge.act) { edge.act = 0; if (interact) act(interact); }
  if (dv.pry) {
    const it = dv.pry.item; dv.pry.t += dt;
    if (!interact || interact.item !== it) { dv.pry = null; }
    else { if (Math.random() < dt * 5) sfx.pry(); if (dv.pry.t >= dv.pry.need) { dv.pry = null; openChest(it); } }
  }
  // --- discoveries
  if (!dead) discoverNear();
  // --- the diver model: heading follows velocity, kicks with speed
  const hs = Math.hypot(D.vel.x, D.vel.z), sp = D.vel.length();
  if (hs > 0.25) D.yaw = lerpAngle(D.yaw, Math.atan2(D.vel.x, D.vel.z), 1 - Math.exp(-6 * dt));
  const tp = sp > 0.4 ? -Math.atan2(D.vel.y, Math.max(hs, 0.01)) * 0.8 : dead ? -1.2 : -0.7;
  D.pitch = damp(D.pitch, clamp(tp, -1.3, 1.1), 4, dt);
  D.kick += dt * (2.5 + sp * 3.2);
  const ka = 0.12 + Math.min(sp, 4) * 0.12;
  diver.root.position.copy(D.pos); diver.root.rotation.set(D.pitch, D.yaw, Math.sin(D.kick * 0.5) * 0.04, 'YXZ');
  diver.legL.rotation.x = Math.sin(D.kick) * ka; diver.legR.rotation.x = -Math.sin(D.kick) * ka;
  const reach = interact && interact.type === 'item' ? 1 : 0;
  diver.armL.rotation.x = damp(diver.armL.rotation.x, reach ? -2.6 : 0.2 + Math.sin(D.kick * 0.5) * 0.05, 6, dt); diver.armR.rotation.x = diver.armL.rotation.x;
  diver.bag.scale.setScalar(0.6 + Math.min(1, load) * 0.8);
  // --- camera: orbit behind and above, pulled in when something is in the way
  updateCam(dt);
  // --- lamp: from the mask along the camera's view
  const L = LAMP[save.up.lamp];
  _h.set(0, 0.2, 0.5).applyEuler(diver.root.rotation).add(D.pos);
  lamp.position.copy(_h); lamp.target.position.copy(_h).addScaledVector(_f, 10);
  lamp.intensity = dv.lampOn && !(dead && dv.reason === 'blackout') ? L.i : 0; lamp.distance = L.d; lamp.angle = L.a;
  lamp.shadow.camera.far = L.d;
  U.uLampPos.value.copy(_h); U.uLampDir.value.copy(_f); U.uLampOn.value = lamp.intensity > 0 ? 1 : 0;
  beam.position.copy(_h); beam.lookAt(_w.copy(_h).add(_f)); beam.material.uniforms.uStr.value = lamp.intensity > 0 ? 0.25 + sstep(6, 40, depth) * 0.75 : 0;
  diver.lampGlow.visible = lamp.intensity > 0;
  // --- flares
  let newest = null;
  for (const f of flarePool) {
    if (f.life <= 0) continue;
    f.life -= dt;
    if (!f.rest) { f.v.multiplyScalar(Math.exp(-1.4 * dt)); f.v.y -= 0.9 * dt; f.p.addScaledVector(f.v, dt); const hy = site.heightAt(f.p.x, f.p.z) + 0.05; if (f.p.y < hy || site.colSdf(f.p.x, f.p.y, f.p.z) < 0.05) { f.p.y = Math.max(f.p.y, hy); f.rest = true; } }
    f.m.rotation.z += dt * (f.rest ? 0 : 6);
    if (Math.random() < dt * 14) bubbles.emit(f.p.x, f.p.y + 0.1, f.p.z, 1, 0.05, 0.03, 0.6);
    f.s.material.opacity = 0.75 + Math.random() * 0.25;
    if (f.life <= 0) f.m.visible = false; else if (!newest || f.life > newest.life) newest = f;
  }
  if (newest) { flareLight.position.copy(newest.p).y += 0.4; flareLight.intensity = Math.min(1, newest.life / 2) * (13 + Math.sin(time * 37) * 2 + Math.random() * 2.5); } else flareLight.intensity = 0;
  // --- ending
  if (dead) { dv.endT += dt; $('#fade').style.opacity = String(clamp((dv.endT - 0.6) / 1.6, 0, 1)); if (dv.endT > 2.4) { $('#fade').style.opacity = '0'; finishDive(); } }
  dv.hurt = Math.max(0, dv.hurt - dt * 1.4);
}
function lerpAngle(a, b, t) { let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI; return a + d * t; }

function updateCam(dt) {
  const tgt = _h.copy(D.pos).add(_w.set(0, 0.45, 0));
  camForward(_f);
  let d = cam.dist; const step = 0.25;
  for (let s = 1.1; s <= cam.dist; s += step) { const x = tgt.x - _f.x * s, y = tgt.y - _f.y * s + 0.3 * (s / cam.dist), z = tgt.z - _f.z * s; if (site.sdf(x, y, z) < 0.32 || y > -0.25) { d = Math.max(1.1, s - step); break; } }
  cam.curD = cam.init ? Math.min(d, damp(cam.curD, d, 3, dt)) : d;
  const want = _v.set(tgt.x - _f.x * cam.curD, tgt.y - _f.y * cam.curD + 0.3 * (cam.curD / cam.dist), tgt.z - _f.z * cam.curD);
  if (!cam.init) { cam.pos.copy(want); cam.init = true; } else cam.pos.lerp(want, 1 - Math.exp(-14 * dt));
  cam.pos.y = Math.min(cam.pos.y, -0.3);
  camera.position.copy(cam.pos);
  camera.lookAt(tgt.x + _f.x * 2, tgt.y + _f.y * 2, tgt.z + _f.z * 2);
}

function throwFlare() {
  if (dv.flares <= 0) { toast('No flares left'); sfx.full(); return; }
  const f = flarePool.find((x) => x.life <= 0) || flarePool.reduce((a, b) => (a.life < b.life ? a : b));
  dv.flares--; f.life = 24; f.rest = false; f.m.visible = true;
  f.p.copy(D.pos).add(_w.set(0, 0.3, 0)); camForward(_f); f.v.copy(_f).multiplyScalar(7).add(D.vel).add(_w.set(0, 1.2, 0));
  sfx.flare(); G.say(`Flare thrown. ${dv.flares} left.`);
}

function findInteract() {
  let best = null, bd = 1e9;
  const bx = D.pos.x, by = D.pos.y, bz = D.pos.z;
  if (dv.maxDepth > 6 && Math.hypot(bx, bz) < 5.5 && by > -4) return { type: 'boat', d: 0 };
  for (const it of site.items) {
    if (it.taken) continue;
    const d = Math.hypot(it.x - bx, it.y + 0.3 - by, it.z - bz);
    if (d < 2.5 && d < bd) { bd = d; best = { type: 'item', item: it, d }; }
  }
  for (let i = 0; i < site.buoys.length; i++) { const b = site.buoys[i], d = Math.hypot(b.x - bx, b.y + 0.8 - by, b.z - bz); if (d < 3.2 && d < bd && dv.bag.length) { bd = d; best = { type: 'basket', b, d }; } }
  return best;
}
function act(t) {
  if (t.type === 'boat') { endDive('aboard'); return; }
  if (t.type === 'basket') { const n = dv.bag.length, v = bagValue(); bankBag('buoy'); toast(`Haul sent up · +${v}`, `${n} item${n > 1 ? 's' : ''} safe on the boat`); sfx.bank(); bubbles.emit(t.b.x, t.b.y + 1.5, t.b.z, 40, 1, 0.08, 1.6); G.say(`Sent up ${n} items worth ${v} marks.`); return; }
  const it = t.item;
  if (it.sealed) {
    if (!save.up.crowbar) { toast('Sealed chest', 'You need a crowbar from the dive shop'); sfx.full(); return; }
    if (!dv.pry) { dv.pry = { item: it, t: 0, need: save.up.crowbar >= 2 ? 0.8 : 1.8 }; sfx.pry(); }
    return;
  }
  grab(it);
}
function grab(it) {
  if (bagKg() + it.kg > dv.bagCap + 1e-6) { toast('Bag too heavy', `Bank your haul first (${it.kg} kg needed)`); sfx.full(); return false; }
  it.taken = true; siteMesh.hideItem(it.id); glints.hide(site.items.indexOf(it));
  dv.bag.push(it); it.kg >= 4 ? sfx.heavy() : sfx.grab();
  bubbles.emit(it.x, it.y + 0.3, it.z, 6, 0.3, 0.04, 0.8);
  if (!discover('items', it.kind, ITEMS[it.kind].name, ITEMS[it.kind].desc)) G.say(`${ITEMS[it.kind].name}, ${it.value} marks.`);
  return true;
}
function openChest(it) {
  it.sealed = false; sfx.open();
  bubbles.emit(it.x, it.y + 0.4, it.z, 24, 0.5, 0.06, 1);
  if (!grab(it)) { toast('Chest pried open', 'Bank your haul to make room for it'); }
}
function bankBag(where) {
  for (const it of dv.bag) { dv.banked.push(it); dv.bankedValue += it.value; }
  dv.bag.length = 0;
  void where;
}
function discoverNear() {
  const p = D.pos;
  for (const f of site.feats) {
    if (!f.name || dv.discovered.has(f)) continue;
    const d = Math.hypot(p.x - f.x, p.z - f.z);
    const near = f.kind === 'cavern' ? site.inCave(p.x, p.y, p.z) === f : d < f.r + (f.kind === 'garden' ? -1 : 5);
    if (near) { dv.discovered.add(f); if (!discover('places', f.kind, f.name, PLACES.find((x) => x[0] === f.kind)[1])) toast(f.name, PLACES.find((x) => x[0] === f.kind)[1]); }
  }
  if (site.def.trench && site.trenchDist(p.x, p.z) < 16 && p.y < site.predator.rim + 2 && !dv.discovered.has('trench')) { dv.discovered.add('trench'); if (!discover('places', 'trench', 'The trench', 'No light reaches the bottom')) toast('The trench', 'Keep your lamp low'); }
  const C = creatures;
  if (!save.codex.creatures.fish && C.counts.fish) { const fm = C.fishMesh.instanceMatrix.array; for (let i = 0; i < C.counts.fish; i += 5) if (Math.hypot(fm[i * 16 + 12] - p.x, fm[i * 16 + 13] - p.y, fm[i * 16 + 14] - p.z) < 7) { discover('creatures', 'fish', 'Silverside shoal', CREATURES[0][2]); break; } }
  if (!save.codex.creatures.jelly) for (const j of C.jellies) if (Math.hypot(j.x - p.x, j.y - p.y, j.z - p.z) < 7) { discover('creatures', 'jelly', 'Lantern jelly', CREATURES[1][2]); break; }
  if (!save.codex.creatures.eel) for (const e of C.eels) if (e.state !== 'hide' && e.a.distanceTo(p) < 7) { discover('creatures', 'eel', 'Reef moray', CREATURES[2][2]); break; }
  if (!save.codex.creatures.lantern && C.predator && C.predator.pos.distanceTo(p) < 30) discover('creatures', 'lantern', 'Old Lantern', CREATURES[3][2]);
}
function onCreatureEvent(e) {
  if (state !== 'dive') return;
  const knock = (x, y, z, k) => { _w.set(D.pos.x - x, D.pos.y - y, D.pos.z - z).normalize(); D.vel.addScaledVector(_w, k); };
  if (e.type === 'sting') { dv.air -= 9; dv.hurt = 1; dv.stun = 1.2; knock(e.x, e.y, e.z, 2.5); sfx.sting(); toast('Stung!', 'Jellyfish threads hang below the bell'); G.say('Stung by a jellyfish. Air lost.'); }
  else if (e.type === 'eel') { dv.air -= 14; dv.hurt = 1; dv.stun = 0.8; D.vel.addScaledVector(_w.set(e.dx, e.dy, e.dz), 5); sfx.bite(); toast('Eel bite!', 'Stay clear of the front of its hole'); G.say('Bitten by an eel. Air lost.'); }
  else if (e.type === 'hiss') sfx.hiss();
  else if (e.type === 'bite') { dv.air -= Math.max(25, dv.cap * 0.3); dv.hurt = 1.4; dv.stun = 1.6; D.vel.addScaledVector(_w.set(e.dx, e.dy, e.dz).normalize(), 9); D.vel.y += 3; sfx.bite(); sfx.roar(); toast('Old Lantern!', 'Throw a flare to draw it off'); G.say('Old Lantern bit you. A lot of air lost.'); }
  else if (e.type === 'growl') { sfx.growl(); toast('Something is circling', 'Lamp off, or throw a flare'); }
  else if (e.type === 'roar') sfx.roar();
  else if (e.type === 'lured') { if (dv.msgT <= 0) { toast('It goes for the flare'); dv.msgT = 3; } }
}

function updateFx(dt) {
  const d = Math.max(0, -camera.position.y);
  const inCave = site && site.inCave(camera.position.x, camera.position.y, camera.position.z);
  caveK = damp(caveK, inCave ? 1 : 0, 2, dt);
  fogAt(d, fogCol); if (caveK > 0) fogCol.lerp(_c0.setHex(0x020a10), caveK * 0.7);
  scene.fog.color.copy(fogCol); renderer.setClearColor(fogCol);
  scene.fog.density = lerp(0.021, 0.03, sstep(0, 70, d)) * (1 - sstep(80, 130, d) * 0.18) * (1 + caveK * 0.4);
  const light = Math.exp(-d / 21);
  hemi.intensity = (2.1 * light + 0.09 + sstep(35, 110, d) * 0.16) * (1 - caveK * 0.6) + caveK * 0.4; sun.intensity = 2.3 * Math.exp(-d / 19) * (1 - caveK * 0.92);
  hemi.color.setHex(0x9fe8ff).lerp(_c0.setHex(0x3a6a90), sstep(10, 60, d)).lerp(_c0.setHex(0x2ab8c0), caveK * 0.8);
  U.uCausStr.value = 1 - caveK; U.uGlow.value = 0.8 + 0.8 * sstep(15, 70, d);
  rays.update(camera.position, d, Math.exp(-d / 30) * (1 - caveK) * 1.0);
  snow.mat.uniforms.uAmb.value = 0.25 + light * 0.9;
  surface.mat.uniforms.uFog.value.copy(fogCol); surface.mat.uniforms.uBright.value = 0.4 + light * 0.9;
  bubbles.update(dt);
  if (site) for (const v of site.vents) if (Math.random() < dt * (v.left > 2 ? 16 : 3)) bubbles.emit(v.x + (Math.random() - 0.5) * 0.5, v.y, v.z + (Math.random() - 0.5) * 0.5, 1, 0.3, 0.035 + Math.random() * 0.04, 1.2);
  post.uniforms.uDeep.value = sstep(10, 90, d); post.uniforms.uWarp.value = G.reduced ? 0 : 1;
  hurtFx = damp(hurtFx, dv && state === 'dive' ? dv.hurt : 0, 8, dt);
  post.uniforms.uHurt.value = Math.min(1, hurtFx);
}
const _c0 = new THREE.Color();

// ---------------------------------------------------------------- HUD
const hudEl = $('#hud'), touchEl = $('#touch'), promptEl = $('#prompt'), vig = $('#vig'), marksEl = $('#marks');
const marks = [];
function mark(cls, label) { const el = document.createElement('div'); el.className = 'mk ' + cls; el.innerHTML = '<i></i><span></span>'; el.querySelector('span').textContent = label; marksEl.append(el); return el; }
let hudAcc = 0;
const _p = new THREE.Vector3();
function placeMark(el, x, y, z, label) {
  _p.set(x, y, z); const dist = _p.distanceTo(D.pos); _p.project(camera);
  const behind = _p.z > 1; let sx = (_p.x * 0.5 + 0.5) * innerWidth, sy = (-_p.y * 0.5 + 0.5) * innerHeight;
  if (behind) { sx = innerWidth - sx; sy = innerHeight - 40; }
  const m = 52; sx = clamp(sx, m, innerWidth - m); sy = clamp(sy, 64, innerHeight - 64);
  el.style.transform = `translate(${sx.toFixed(0)}px,${sy.toFixed(0)}px) translate(-50%,-50%)`;
  el.lastChild.textContent = `${label} ${Math.round(dist)} m`;
  el.hidden = dist < 5;
}
function updateHud(dt) {
  if (state !== 'dive' && state !== 'ending') return;
  hudAcc += dt;
  // markers every frame
  if (!marks.length) { marks.push(mark('boat', 'BOAT')); for (let i = 0; i < 2; i++) marks.push(mark('buoy', 'BUOY')); marks.push(mark('pocket', 'WRECK?')); }
  placeMark(marks[0], 0.4, -0.8, -0.5, 'BOAT');
  for (let i = 0; i < 2; i++) { const b = site.buoys[i]; marks[i + 1].hidden = !b; if (b) { placeMark(marks[i + 1], b.x, b.y + 1.5, b.z, 'BUOY'); if (!dv.bag.length) marks[i + 1].hidden = true; } }
  const und = site.feats.find((f) => f.name && !dv.discovered.has(f) && ['ship', 'freighter', 'plane', 'ruins'].includes(f.kind) && Math.hypot(f.x - D.pos.x, f.z - D.pos.z) < 75);
  marks[3].hidden = !und || save.dives > 3; if (und && save.dives <= 3) placeMark(marks[3], und.x, und.bed + 3, und.z, 'WRECK?');
  // vignette: hurt flash, low air, pressure
  const airK = dv.air / dv.cap, over = -D.pos.y > dv.rating;
  vig.style.setProperty('--hurt', Math.min(1, hurtFx).toFixed(2));
  vig.style.setProperty('--low', (airK < 0.25 ? (0.5 + 0.5 * Math.sin(time * 6)) * (1 - airK * 3) : 0).toFixed(2));
  vig.style.setProperty('--press', (over ? 0.6 + 0.4 * Math.sin(time * 4) : 0).toFixed(2));
  if (hudAcc < 0.1) return; hudAcc = 0;
  const depth = -D.pos.y, z = zoneOf(depth);
  $('#depthN').textContent = depth.toFixed(depth < 10 ? 1 : 0);
  const zEl = $('#zone'); zEl.textContent = over ? `Too deep · rated ${dv.rating} m` : `${ZONES[z].name} · rated ${dv.rating} m`; zEl.classList.toggle('warn', over);
  $('#airBar').style.transform = `scaleX(${clamp(airK, 0, 1).toFixed(3)})`; $('#airPct').textContent = Math.max(0, Math.round(airK * 100));
  const ab = $('#airBox'); ab.classList.toggle('mid', airK < 0.5 && airK >= 0.25); ab.classList.toggle('low', airK < 0.25);
  const kg = bagKg(); $('#bagBar').style.transform = `scaleX(${clamp(kg / dv.bagCap, 0, 1).toFixed(3)})`; $('#bagKg').textContent = kg % 1 ? kg.toFixed(1) : kg; $('#bagCap').textContent = dv.bagCap;
  $('#bagBox').classList.toggle('full', kg >= dv.bagCap - 0.5);
  $('#haulV').textContent = bagValue(); $('#bankedV').textContent = dv.bankedValue;
  $('#flareChip').textContent = `Flares ${dv.flares}`; $('#flareChip').classList.toggle('off', !dv.flares);
  $('#lampChip').textContent = dv.lampOn ? 'Lamp on' : 'Lamp off'; $('#lampChip').classList.toggle('off', !dv.lampOn);
  $('#tLamp').classList.toggle('on', dv.lampOn);
  // prompt
  let txt = '', no = false, key = touchUI ? 'GRAB' : 'E';
  if (interact) {
    if (interact.type === 'boat') txt = dv.bag.length ? `${key} · Climb aboard and sell ${bagValue()} marks of salvage` : `${key} · Climb aboard and end the dive`;
    else if (interact.type === 'basket') txt = `${key} · Send your bag up the buoy line (+${bagValue()})`;
    else { const it = interact.item, nm = ITEMS[it.kind].name; if (it.sealed && !save.up.crowbar) { txt = `${nm} · needs a crowbar`; no = true; } else if (dv.pry && dv.pry.item === it) txt = `Prying open… ${Math.round((dv.pry.t / dv.pry.need) * 100)}%`; else if (bagKg() + it.kg > dv.bagCap) { txt = `${nm} · bag too heavy (${it.kg} kg)`; no = true; } else txt = `${key} · ${it.sealed ? 'Pry open' : 'Grab'} ${nm} · ${it.value} · ${it.kg} kg`; }
  }
  if (txt !== lastPromptKey) { lastPromptKey = txt; promptEl.textContent = txt; promptEl.hidden = !txt; promptEl.classList.toggle('no', no); }
}

// ---------------------------------------------------------------- render, loop and pausing
function render() {
  renderer.info.reset();
  creatures.sync();
  post.render(scene, camera);
}
let running = false, last = 0, raf = 0, frames = 0, slowAcc = 0, slowN = 0, verySlow = 0, fpsAcc = 0, fpsN = 0;
function frame(now) {
  raf = 0; if (!running) return;
  const raw = now - (last || now), dt = Math.min(0.05, raw / 1000); last = now;
  update(dt); updateHud(dt); render();
  if (++frames === 2) G.ready();
  // a device far too slow (several raw frames over 100 ms) steps down at once
  if (!qLock && quality < 3 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 3 && frames > 60) { slowAcc += raw / 1000; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 45) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += dt; fpsN++;
  raf = requestAnimationFrame(frame);
}
function loop() { if (!running && !G.paused) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
G.onPause(() => { halt(); audio.suspend(); audio.ambience(false); for (const k in keys) keys[k] = 0; stick.active = false; stick.x = stick.y = 0; touchHold.up = touchHold.down = 0; renderStick(); });
G.onResume(() => { audio.resume(); loop(); });
audio.setBlocked(() => G.paused);
function userPause() { if (state !== 'dive' || G.has('user')) return; G.pause('user'); $('#pause').hidden = false; $('#resume').focus({ preventScroll: true }); }
function userResume() { $('#pause').hidden = true; G.resume('user'); canvas.focus({ preventScroll: true }); }
setInterval(() => { if (!G.paused && (state === 'dive')) audio.ambience(true, -D.pos.y, caveK > 0.5); else if (!G.paused) audio.ambience(state === 'title' || state === 'debrief', 12); }, 400);

// ---------------------------------------------------------------- UI
function showUI() {
  $('#title').hidden = state !== 'title';
  $('#debrief').hidden = state !== 'debrief';
  hudEl.hidden = !(state === 'dive' || state === 'ending');
  touchEl.hidden = !(state === 'dive' && touchUI);
  if (state !== 'dive') { promptEl.hidden = true; lastPromptKey = ''; }
  renderTitle();
}
function renderTitle() {
  for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === save.mode));
  $('#bankAmt').textContent = save.bank.toLocaleString('en');
  const i = save.site, def = siteDef(i), um = unlockedMax();
  $('#siteName').textContent = `${i + 1}. ${def.name}`;
  const deep = def.trench || def.floor[1], need = RATING.findIndex((r) => r >= def.floor[1] - 6);
  const cleared = (save.taken[i] || []).length;
  $('#siteInfo').textContent = `${def.floor[0]}–${deep} m · ${need > save.up.depth ? `rating ${RATING[need]} m recommended` : def.blurb}${cleared ? ` · ${cleared} recovered` : ''}`;
  $('#sitePrev').disabled = i <= 0;
  $('#siteNext').disabled = false;
  $('#siteNext').setAttribute('aria-label', i + 1 > um ? `Next dive site is locked: bank ${UNLOCK(i + 1) - save.earned} more marks` : 'Next dive site');
}
function setupTouch() { document.body.classList.toggle('touch', touchUI); touchEl.hidden = !(state === 'dive' && touchUI); }
for (const b of document.querySelectorAll('[data-mode]')) b.addEventListener('click', () => { save.mode = b.dataset.mode; persist(); renderTitle(); sfx.click(); });
function pickSite(di) {
  const n = save.site + di, um = unlockedMax();
  if (n < 0) return;
  if (n > um) { sfx.full(); $('#siteInfo').textContent = `Locked · bank ${UNLOCK(n) - save.earned} more marks to chart ${siteDef(n).name}`; return; }
  save.site = n; persist(); sfx.click(); loadSite(n); renderTitle();
}
$('#sitePrev').addEventListener('click', () => pickSite(-1));
$('#siteNext').addEventListener('click', () => pickSite(1));
$('#dive').addEventListener('click', () => startDive());
$('#again').addEventListener('click', () => startDive());
$('#toTitle').addEventListener('click', toTitle);
$('#resume').addEventListener('click', userResume);
$('#quit').addEventListener('click', () => { userResume(); endDive('quit'); });
$('#pauseBtn').addEventListener('click', userPause);
function toTitle() { state = 'title'; dv = null; diver.root.visible = false; if (siteIdx !== save.site) loadSite(save.site); else creatures.spawn(site, { hostile: false }); showUI(); loop(); $('#dive').focus({ preventScroll: true }); }
// shop
const shopEl = $('#shop'), codexEl = $('#codex'); let panelFrom = null;
function openPanel(el, fill) { panelFrom = document.activeElement; fill(); el.hidden = false; el.querySelector('.cta').focus({ preventScroll: true }); }
function closePanel(el) { el.hidden = true; renderTitle(); if (panelFrom && panelFrom.focus) panelFrom.focus({ preventScroll: true }); }
function renderShop() {
  $('#shopBank').textContent = save.bank.toLocaleString('en');
  const list = $('#shopList'); list.replaceChildren();
  for (const [k, u] of Object.entries(UPG)) {
    const lv = save.up[k], li = document.createElement('li');
    li.innerHTML = '<div class="un"><b></b><span></span><i class="pips"></i></div><button type="button" class="btn buy"></button>';
    li.querySelector('b').textContent = u.name; li.querySelector('span').textContent = lv >= u.max ? u.desc(lv) : `${u.desc(lv)} → ${u.desc(lv + 1).replace(/^(Holds|Carries|Beam reaches|Safe to|Swim) /, '')}`;
    if (k === 'crowbar') li.querySelector('span').textContent = u.desc(lv);
    const pips = li.querySelector('.pips'); pips.innerHTML = Array.from({ length: u.max }, (_, i) => `<em class="${i < lv ? 'on' : ''}"></em>`).join(''); pips.setAttribute('aria-label', `Level ${lv} of ${u.max}`);
    const btn = li.querySelector('.buy');
    if (lv >= u.max) { btn.textContent = 'Maxed'; btn.disabled = true; }
    else { const c = u.cost[lv]; btn.textContent = c.toLocaleString('en'); btn.setAttribute('aria-label', `Buy ${u.name} level ${lv + 1} for ${c} marks`); btn.disabled = save.bank < c; btn.addEventListener('click', () => buy(k)); }
    list.append(li);
  }
}
function buy(k) {
  const u = UPG[k], lv = save.up[k]; if (lv >= u.max || save.bank < u.cost[lv]) return false;
  save.bank -= u.cost[lv]; save.up[k] = lv + 1; persist(); sfx.buy(); renderShop(); renderTitle();
  G.say(`${u.name} is now level ${lv + 1}.`); return true;
}
function renderCodex() {
  const list = $('#codexList'); list.replaceChildren();
  const add = (cls, b, s) => { const li = document.createElement('li'); li.className = cls; const bb = document.createElement('b'); bb.textContent = b; li.append(bb); if (s) li.append(s); list.append(li); };
  const head = (t) => { const li = document.createElement('li'); li.className = 'h'; li.textContent = t; list.append(li); };
  let found = 0, total = 0;
  head('Places'); for (const [k, nm] of PLACES) { total++; const v = save.codex.places[k]; if (v) found++; add(v ? '' : 'unk', v ? (v === nm ? nm : v) : '???', v && v !== nm ? nm : 'Not found yet'); }
  head('Valuables'); for (const [k, it] of Object.entries(ITEMS)) { total++; const v = save.codex.items[k]; if (v) found++; add(v ? '' : 'unk', v ? it.name : '???', v ? it.desc : 'Not found yet'); }
  head('Creatures'); for (const [k, nm, ds] of CREATURES) { total++; const v = save.codex.creatures[k]; if (v) found++; add(v ? '' : 'unk', v ? nm : '???', v ? ds : 'Not seen yet'); }
  $('#codexSum').textContent = `${found} of ${total} discovered`;
}
$('#shopBtn').addEventListener('click', () => openPanel(shopEl, renderShop));
$('#dbShop').addEventListener('click', () => openPanel(shopEl, renderShop));
$('#shopClose').addEventListener('click', () => closePanel(shopEl));
$('#codexBtn').addEventListener('click', () => openPanel(codexEl, renderCodex));
$('#dbCodex').addEventListener('click', () => openPanel(codexEl, renderCodex));
$('#codexClose').addEventListener('click', () => closePanel(codexEl));
// mute
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
// help
const help = $('#help');
$('#helpBtn').addEventListener('click', () => { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); $('#helpTitle').focus(); G.pause('help'); });
$('#helpClose').addEventListener('click', () => help.close());
help.addEventListener('close', () => { G.resume('help'); $('#helpBtn').focus({ preventScroll: true }); });

// keyboard
addEventListener('keydown', (e) => {
  if (help.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!shopEl.hidden || !codexEl.hidden) { if (e.key === 'Escape') closePanel(!shopEl.hidden ? shopEl : codexEl); return; }
  const onBtn = e.target && e.target.closest && e.target.closest('button');
  const k = KEYMAP[e.key];
  if (state === 'dive') {
    if (k) { e.preventDefault(); keys[k] = 1; return; }
    if (!e.repeat) {
      if (e.key === 'e' || e.key === 'E' || (e.key === 'Enter' && !onBtn)) { edge.act = 1; return; }
      if (e.key === 'f' || e.key === 'F') { edge.flare = 1; return; }
      if (e.key === 'q' || e.key === 'Q') { edge.lamp = 1; return; }
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { if (G.has('user')) userResume(); else userPause(); return; }
    }
  } else if (!e.repeat && (e.key === 'p' || e.key === 'P' || e.key === 'Escape') && G.has('user')) { userResume(); return; }
  if ((e.key === 'm' || e.key === 'M') && !e.repeat) { audio.setMuted(!audio.muted); renderMute(); return; }
  if (e.key === 'Enter' && !onBtn && (state === 'title' || state === 'debrief')) startDive();
});
addEventListener('keyup', (e) => { const k = KEYMAP[e.key]; if (k) keys[k] = 0; if (e.key === 'Shift') keys.down = 0; });
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });

// pointer: mouse drag looks; touch: left stick swims, right side drags to look
const knob = $('#stickKnob'), base = $('#stickBase');
function renderStick() {
  base.hidden = knob.hidden = !stick.active;
  if (!stick.active) return;
  base.style.left = stick.bx + 'px'; base.style.top = stick.by + 'px';
  knob.style.left = stick.bx + stick.x * 46 + 'px'; knob.style.top = stick.by + stick.y * 46 + 'px';
  knob.classList.toggle('sprint', stick.full > 0.25);
}
canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'dive') return;
  if (e.pointerType === 'mouse') { if (e.button !== 0 && e.button !== 2) return; look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY; canvas.setPointerCapture(e.pointerId); return; }
  if (!touchUI) { touchUI = true; setupTouch(); }
  if (!stick.active && e.clientX < innerWidth * 0.42) { Object.assign(stick, { active: true, id: e.pointerId, bx: e.clientX, by: e.clientY, x: 0, y: 0, full: 0 }); canvas.setPointerCapture(e.pointerId); renderStick(); }
  else if (look.id < 0) { look.id = e.pointerId; look.x = e.clientX; look.y = e.clientY; canvas.setPointerCapture(e.pointerId); }
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId === look.id) {
    const k = e.pointerType === 'mouse' ? 0.0055 : 0.008;
    cam.yaw -= (e.clientX - look.x) * k; cam.pitch = clamp(cam.pitch - (e.clientY - look.y) * k, -1.25, 1.0); cam.dragT = 0;
    look.x = e.clientX; look.y = e.clientY; return;
  }
  if (stick.active && e.pointerId === stick.id) {
    const dx = e.clientX - stick.bx, dy = e.clientY - stick.by, d = Math.hypot(dx, dy), R = 46, m = Math.min(1, d / R);
    stick.x = d ? (dx / d) * (m < 0.12 ? 0 : m) : 0; stick.y = d ? (dy / d) * (m < 0.12 ? 0 : m) : 0;
    if (d > R * 1.5) { stick.bx = e.clientX - (dx / d) * R * 1.5; stick.by = e.clientY - (dy / d) * R * 1.5; }
    renderStick();
  }
});
const endPtr = (e) => { if (e.pointerId === look.id) look.id = -1; if (stick.active && e.pointerId === stick.id) { stick.active = false; stick.x = stick.y = 0; stick.full = 0; renderStick(); } };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('wheel', (e) => { if (state === 'dive') { e.preventDefault(); cam.dist = clamp(cam.dist + Math.sign(e.deltaY) * 0.5, 3, 8); } }, { passive: false });
setInterval(() => { if (stick.active && Math.hypot(stick.x, stick.y) > 0.92) stick.full += 0.1; else stick.full = 0; if (stick.active) renderStick(); }, 100);
const hold = (el, key) => { el.addEventListener('pointerdown', (e) => { e.preventDefault(); touchHold[key] = 1; el.setPointerCapture(e.pointerId); }); const up = () => { touchHold[key] = 0; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up); };
hold($('#tUp'), 'up'); hold($('#tDown'), 'down');
for (const [id, k] of [['#tGrab', 'act'], ['#tFlare', 'flare'], ['#tLamp', 'lamp']]) { const el = $(id); el.addEventListener('pointerdown', (e) => { e.preventDefault(); edge[k] = 1; }); el.addEventListener('click', (e) => { if (e.detail === 0) edge[k] = 1; }); }
if (G.coarse) $('#keys').textContent = 'Left thumb swims · drag right side to look · buttons to rise, sink and grab';

// ---------------------------------------------------------------- boot
applyQuality();
// Load the Kenney models first; if they fail or take too long, the code-made ones stand in.
Promise.race([loadKit('models.glb'), new Promise((res) => setTimeout(() => res(null), 10000))])
  .catch((e) => { console.warn('Deep Salvage: models.glb did not load; using the built-in models.', e); return null; })
  .then((k) => {
    kit = k;
    boat.add(kit ? kitBoat(kit) : buildBoat());
    loadSite(save.site);
    showUI();
    update(0.016);
    renderer.compile(scene, camera);
    loop();
    if (DEBUG) debugHook();
  });
/** The dive boat: Kenney's small fishing boat at 2.3×, riding with its hull under the surface. */
function kitBoat(kit) {
  const g = kit.clone('boat');
  g.scale.setScalar(2.3); g.position.y = -1.05;
  g.traverse((o) => { if (o.isMesh) { o.material = new THREE.MeshLambertMaterial({ map: o.material.map, color: o.material.color }); o.castShadow = false; } });
  // our dive ladder hangs over the side
  const ladder = new THREE.Group(), steel = new THREE.MeshLambertMaterial({ color: 0xb8bcbe });
  for (const x of [-0.42, 0.42]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.4, 0.07), steel); m.position.set(x, -0.6, 0); ladder.add(m); }
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.06), steel); m.position.set(0, 0.3 - i * 0.4, 0); ladder.add(m); }
  ladder.rotation.y = Math.PI / 2; ladder.position.set(2.12, 0, -1.2);
  const out = new THREE.Group(); out.add(g, ladder);
  return out;
}

// ---------------------------------------------------------------- debug hook
function debugHook() {
  const bot = { target: null, tT: 0, px: 0, py: 0, pz: 0, stuck: 0, rise: 0, skip: new Set(), mode: 'collect' };
  function botInput(dt) {
    const out = { dir: [0, 0, 0], act: false, sprint: false };
    if (!dv || state !== 'dive') return out;
    cam.yaw = lerpAngle(cam.yaw, D.yaw, 0.03); cam.pitch = damp(cam.pitch, -0.3, 2, dt);
    const p = D.pos, speed = dv.speed;
    const drainAt = (y) => 0.55 * (1 + -y / 30) * (dv.calm ? 0.6 : 1);
    const home = [site.ax * 2.8, -1.4, site.az * 2.8], toBoat = Math.hypot(p.x, p.y, p.z), needBoat = (toBoat / speed) * drainAt(p.y) * 1.5 + 10;
    let tgt = null, kind = 'item';
    const full = dv.bag.length && bagKg() > dv.bagCap - 1.5;
    if (dv.air < needBoat || bot.mode === 'home') { bot.mode = 'home'; tgt = home; kind = 'boat'; }
    else if (full) { let bb = null, bd = 1e9; for (const b of site.buoys) { const d = Math.hypot(b.x - p.x, b.y - p.y, b.z - p.z); if (d < bd) { bd = d; bb = b; } } if (bb && bd < toBoat) { tgt = [bb.x, bb.y + 0.9, bb.z]; kind = 'basket'; } else { bot.mode = 'home'; tgt = home; kind = 'boat'; } }
    else {
      let best = null, bs = 1e9;
      for (const it of site.items) {
        if (it.taken || bot.skip.has(it.id) || (it.sealed && !save.up.crowbar) || -it.y > dv.rating - 1 || bagKg() + it.kg > dv.bagCap) continue;
        const d = Math.hypot(it.x - p.x, it.y - p.y, it.z - p.z), back = Math.hypot(it.x, it.y, it.z);
        if ((d + back) / speed * drainAt(it.y) * 1.3 + 12 > dv.air) continue;
        const sc = d - it.value * 0.02; if (sc < bs) { bs = sc; best = it; }
      }
      if (best) { tgt = [best.x, best.y + 0.4, best.z]; if (bot.target !== best) { bot.target = best; bot.tT = 0; } }
      else if (dv.bag.length) { bot.mode = 'home'; tgt = home; kind = 'boat'; }
      else { tgt = home; kind = 'boat'; bot.mode = 'home'; }
    }
    bot.tT += dt;
    if (kind === 'item' && bot.target && bot.tT > 40) { bot.skip.add(bot.target.id); bot.target = null; }
    const dx = tgt[0] - p.x, dy = tgt[1] - p.y, dz = tgt[2] - p.z, d = Math.hypot(dx, dy, dz) || 1;
    let vx = dx / d, vy = dy / d, vz = dz / d;
    // obstacle ahead: climb over it
    if (site.sdf(p.x + vx * 1.6, p.y + vy * 1.6, p.z + vz * 1.6) < 0.7 || bot.rise > 0) { vy = Math.max(vy, 0.8); bot.rise -= dt; }
    const hd = Math.hypot(dx, dz); if (hd > 6 && p.y < site.heightAt(p.x, p.z) + 2.5) vy = Math.max(vy, 0.5);
    bot.stuck += dt; if (bot.stuck > 2) { if (Math.hypot(p.x - bot.px, p.y - bot.py, p.z - bot.pz) < 0.8) bot.rise = 1.5; bot.px = p.x; bot.py = p.y; bot.pz = p.z; bot.stuck = 0; }
    const slow = d < 3 ? d / 3 : 1;
    out.dir = [vx * slow, vy * slow, vz * slow];
    if (interact) {
      if (kind === 'boat' && interact.type === 'boat') out.act = true;
      else if (kind === 'basket' && interact.type === 'basket') out.act = true;
      else if (kind === 'item' && interact.type === 'item' && interact.item === bot.target && !dv.pry) out.act = true;
    }
    return out;
  }
  const snap = () => ({
    state, site: siteIdx, siteName: site && site.name, mode: save.mode, air: dv ? +dv.air.toFixed(2) : 0, cap: dv ? dv.cap : 0, depth: +(-D.pos.y).toFixed(2), maxDepth: dv ? Math.round(dv.maxDepth) : 0,
    bag: dv ? dv.bag.length : 0, bagKg: dv ? bagKg() : 0, banked: dv ? dv.banked.length : 0, bankedValue: dv ? dv.bankedValue : 0, reason: dv ? dv.reason : '', t: dv ? Math.round(dv.t) : 0,
    x: +D.pos.x.toFixed(2), y: +D.pos.y.toFixed(2), z: +D.pos.z.toFixed(2), bank: save.bank, earned: save.earned, up: { ...save.up }, quality, flares: dv ? dv.flares : 0,
    creatures: creatures.counts, bubbles: bubbles.count, instances: siteMesh ? siteMesh.instances : 0, capacity: siteMesh ? siteMesh.capacity : 0, codex: Object.keys(save.codex.places).length + Object.keys(save.codex.items).length + Object.keys(save.codex.creatures).length,
    predator: creatures.predator ? creatures.predator.state : null, finite: [D.pos.x, D.pos.y, D.pos.z, D.vel.x, D.vel.y, D.vel.z].every(Number.isFinite),
  });
  window.__ds = {
    start(mode = 'expedition', o = {}) { save.mode = mode; if (o.site !== undefined) save.site = o.site; startDive(); bot.mode = 'collect'; bot.skip.clear(); bot.target = null; return snap(); },
    /** Advance game time by `sec` in fixed 60 Hz steps without drawing. input: object | 'bot' | fn(snap) */
    step(sec, input) {
      halt();
      const n = Math.round(sec * 60);
      for (let i = 0; i < n; i++) {
        if (G.paused) break;
        scripted = input === 'bot' ? botInput(1 / 60) : typeof input === 'function' ? input(D, dv) : input || {};
        update(1 / 60); updateHud(1 / 60);
        if (state === 'debrief' && input === 'bot') break;
      }
      scripted = null; hudAcc = 1; updateHud(0); render();
      return snap();
    },
    snap, render, get site() { return site; }, get dive() { return dv; }, diver: D, cam, creatures, siteDef,
    fingerprint: (i, seed) => fingerprint(generateSite(i, seed)),
    buy, addMoney(n) { save.bank += n; save.earned += n; persist(); renderTitle(); },
    setAir(a) { if (dv) dv.air = a; }, teleport(x, y, z) { D.pos.set(x, y, z); D.vel.set(0, 0, 0); cam.init = false; },
    grabAt(id) { const it = site.items.find((x) => x.id === id); return it ? grab(it) : false; },
    toTitle, pickSite, get state() { return state; }, get quality() { return quality; }, save,
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; },
    resume() { loop(); }, keys, edge, get kitLoaded() { return !!kit; },
    info() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, programs: renderer.info.programs ? renderer.info.programs.length : 0 }; },
    shot(x, y, z, lx, ly, lz) { halt(); camera.position.set(x, y, z); camera.lookAt(lx, ly, lz); updateFx(0.016); render(); },
  };
}
