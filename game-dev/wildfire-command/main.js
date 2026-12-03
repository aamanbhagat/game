// Wildfire Command: an original real-time firefighting strategy game.
// Command engines, hand crews, dozers, water helicopters, an air tanker and
// evacuation buses against a cell-based wildfire on a seeded low-poly
// landscape. Made by Shortlist. The vehicles, trees, rocks and houses are 3D
// models from Kenney's free kits (kenney.nl, CC0); the rest is made in code.
import * as THREE from 'three';
import { createSim, UNIT, TANKER, TYPES, DT, compass, fmt } from './sim.js';
import { CAMPAIGN, seasonMission } from './missions.js';
import { createView } from './view.js';
import { loadKit } from '../shared/kenney.js';
import { prepareKit } from './kit.js';
import { createFlames, createParticles, createRain } from './fx.js';
import { createAudio } from './audio.js';
import { createG } from './g.js';
import { ICON, createMinimap } from './hud.js';
import { T } from './map.js';
import { clamp, damp, fxr, hashf } from './util.js';
import { createCommander } from './commander.js';

const SLUG = 'wildfire-command', G = createG(SLUG), $ = G.$;
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
const coarse = matchMedia('(pointer: coarse)').matches;

// ---------------- renderer and scene ----------------
const canvas = $('#cv');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; G.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 700);
const hemi = new THREE.HemisphereLight(0xd6e8ff, 0x6a5a3c, 1.25);
const sun = new THREE.DirectionalLight(0xfff0d8, 2.3);
sun.castShadow = true; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.035;
scene.add(hemi, sun, sun.target);
const SUN_DIR = new THREE.Vector3(-0.55, 1, 0.45).normalize();
const fireLights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xff8a3a, 0, 26, 1.5); l.userData = { x: 0, y: 0, i: 0 }; scene.add(l); return l; });
scene.fog = new THREE.Fog(0xbcd3e0, 80, 240);
// Kenney models load while the page starts; without them the game draws its own
const kitP = loadKit('models.glb').then(prepareKit).catch((e) => { console.warn('models.glb did not load; drawing procedural models', e); return null; });
let view = null;
const flames = createFlames(scene, 2600);
const smoke = createParticles(scene, 800, { soft: true, order: 4 });
const glow = createParticles(scene, 600, { additive: true, order: 5 });
const drops = createParticles(scene, 1000, { order: 3 });
const rain = createRain(scene);
const ping = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.55, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7cfc4a, transparent: true, depthTest: false }));
ping.renderOrder = 9; ping.visible = false; ping.userData.t = 9; scene.add(ping);
const audio = createAudio(G.store), sfx = audio.sfx;
const mini = createMinimap($('#mini'));

// ---------------- quality ----------------
const QUAL = [
  { pr: 2, shadow: 2048, flames: 2600, smoke: 800, glow: 600, drops: 1000, rain: 1400, lights: 3 },
  { pr: 1.5, shadow: 1024, flames: 1600, smoke: 480, glow: 360, drops: 600, rain: 900, lights: 2 },
  { pr: 1, shadow: 0, flames: 900, smoke: 260, glow: 200, drops: 360, rain: 500, lights: 1 },
];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 2) : coarse ? 1 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() {
  const Q = QUAL[quality];
  pxRatio = Math.min(devicePixelRatio || 1, Q.pr);
  renderer.setPixelRatio(pxRatio);
  sun.castShadow = Q.shadow > 0;
  if (Q.shadow && sun.shadow.mapSize.x !== Q.shadow) { sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  flames.limit = Q.flames; smoke.limit = Q.smoke; glow.limit = Q.glow; drops.limit = Q.drops; rain.count = Q.rain;
  fireLights.forEach((l, k) => { l.visible = k < Q.lights; });
  resize();
}
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------- saved progress ----------------
const save = {
  stars: G.store.get('stars', {}),
  season: Object.assign({ seed: 0, day: 1, best: 0 }, G.store.get('season', {})),
};
if (!save.season.seed) save.season.seed = 1 + Math.floor(Math.random() * 99999);
function persist() { G.store.set('stars', save.stars); G.store.set('season', save.season); }
const unlockedCount = () => { let n = 1; for (let k = 0; k < CAMPAIGN.length; k++) if ((save.stars[CAMPAIGN[k].id] || 0) > 0) n = Math.max(n, k + 2); return Math.min(CAMPAIGN.length, n); };

// ---------------- game state ----------------
let state = 'title', sim = null, mission = null, missionIdx = -1, speed = 1, lastSpeed = 1, acc = 0, time = 0, mode = 'select', endT = 0, overShown = false, menuOpen = false;
const selected = new Set();
let groups = {};
const cam = { x: 30, y: 30, dist: 50, tx: 30, ty: 30, tdist: 50, yaw: 0, gy: 0, orbit: 0 };
let commander = null, commanderOn = false;
const DEMO = () => { const d = seasonMission(4242, 7); return { ...d, start: [], roster: {}, goals: [{ kind: 'houses', pct: 0 }], bonus: [], limit: 99999 }; };

function load(def, idx) {
  mission = def; missionIdx = idx; sim = createSim(def);
  view.build(sim, !!def.night); mini.build(sim);
  selected.clear(); groups = {}; mode = 'select'; acc = 0; endT = 0; overShown = false;
  smoke.clear(); glow.clear(); drops.clear();
  setupLighting(!!def.night);
  frameCamera(true);
  commander = createCommander(sim);
  if (state !== 'title') { buildTray(); buildGoals(); logEl.replaceChildren(); logItems.length = 0; }
}
function frameCamera(snap) {
  const b = sim.map.base.pad;
  const fires = sim.burningList();
  let fx = b.x, fy = b.y;
  if (fires.length) { fx = 0; fy = 0; for (const i of fires) { fx += sim.cx(i); fy += sim.cy(i); } fx /= fires.length; fy /= fires.length; }
  // frame the fire, the homes and the station together
  const t = sim.map.town, pts = [[fx, fy], [b.x, b.y]];
  if (t) pts.push([t.x, t.y]); else for (const o of sim.houses.slice(0, 3)) pts.push([o.x, o.y]);
  const x0 = Math.min(...pts.map((q) => q[0])), x1 = Math.max(...pts.map((q) => q[0])), y0 = Math.min(...pts.map((q) => q[1])), y1 = Math.max(...pts.map((q) => q[1]));
  const span = Math.max(x1 - x0, (y1 - y0) * 1.3, 16);
  cam.tx = (x0 + x1) / 2; cam.ty = (y0 + y1) / 2 + 1; cam.tdist = clamp(span * 1.05 + 10, 26, sim.W * 1.15);
  if (snap) { cam.x = cam.tx; cam.y = cam.ty; cam.dist = cam.tdist; cam.gy = view.V.surf(cam.x, cam.y); }
}
const SKY = new THREE.Color(), SMOKE = new THREE.Color(0x8a8072), NIGHT_SMOKE = new THREE.Color(0x2a1c16), BG = new THREE.Color();
let night = false;
function setupLighting(n) {
  night = n;
  if (n) { SKY.set(0x0c1222); hemi.color.set(0x4a5a8a); hemi.groundColor.set(0x18120c); hemi.intensity = 0.78; sun.color.set(0x9fb4ff); sun.intensity = 0.55; flames.uniforms.uBright.value = 1.3; }
  else { SKY.set(0xb9d3e3); hemi.color.set(0xd6e8ff); hemi.groundColor.set(0x6a5a3c); hemi.intensity = 1.25; sun.color.set(0xfff0d8); sun.intensity = 2.3; flames.uniforms.uBright.value = 1; }
}

function openBrief(def, idx) {
  state = 'brief'; load(def, idx); showUI();
  $('#briefEye').textContent = def.season ? `Fire Season · Day ${def.day}` : `Mission ${idx + 1} of ${CAMPAIGN.length} · ${def.region}`;
  $('#briefTitle').textContent = def.name;
  $('#briefText').textContent = def.brief;
  const gl = $('#briefGoals'); gl.replaceChildren();
  for (const g of sim.goals) { const li = document.createElement('li'); li.textContent = g.text + (g.primary ? '' : ' (bonus star)'); if (!g.primary) li.className = 'b'; gl.append(li); }
  const w = sim.weather, ev = (def.events || []).map((e) => e.kind === 'wind' ? 'a wind shift' : e.kind === 'rain' ? 'rain later' : e.kind === 'humid' ? 'drying air' : null).filter(Boolean);
  const late = (def.fires || []).filter((f) => f.t).length;
  $('#briefWx').textContent = `Wind ${Math.round(w.speed)} m/s blowing to the ${compass(w.dir)}, humidity ${Math.round(w.hum)}%${ev.length ? `. Expect ${[...new Set(ev)].join(' and ')}` : ''}${late ? `. Lightning: ${late} more ${late === 1 ? 'start' : 'starts'} likely` : ''}${def.night ? '. Night operation' : ''}.`;
  const uu = $('#briefUnits'); uu.replaceChildren();
  const startCount = {}; for (const t of def.start || []) startCount[t] = (startCount[t] || 0) + 1;
  for (const t of TYPES) {
    const on = startCount[t] || 0, call = sim.roster[t] || 0; if (!on && !call) continue;
    const s = document.createElement('span'); s.innerHTML = ICON[t]; s.append(`${on ? on + ' on scene' : ''}${on && call ? ', ' : ''}${call ? `${call} on call ($${UNIT[t].cost})` : ''}`); s.title = UNIT[t].name; uu.append(s);
  }
  if (sim.roster.tanker) { const s = document.createElement('span'); s.innerHTML = ICON.tanker; s.append(`${sim.roster.tanker} tanker ${sim.roster.tanker === 1 ? 'drop' : 'drops'} ($${TANKER.cost})`); uu.append(s); }
  const m = document.createElement('span'); m.className = 'res'; m.textContent = `Budget $${sim.money.toLocaleString('en')}`; uu.append(m);
  if (sim.residents0) { const r = document.createElement('span'); r.className = 'res'; r.innerHTML = ICON.person; r.append(`${sim.residents0} residents at home`); uu.append(r); }
  $('#briefTip').textContent = def.tip || 'Tip: pause the fire with Space whenever you need to think. Orders still work while it is paused.';
  $('#briefTip').hidden = false;
  $('#briefGo').focus({ preventScroll: true });
  G.say(`${def.name}. ${def.brief}`);
}
function startMission() {
  if (state !== 'brief') return;
  state = 'play'; speed = 1; lastSpeed = 1; showUI(); renderSpeed();
  buildTray(); buildGoals(); logEl.replaceChildren(); logItems.length = 0;
  sim.say(`${mission.region}: ${mission.name}. ${sim.residents0 ? `${sim.residents0} residents still at home. ` : ''}Good luck, commander.`, 'info');
  if (mission.tip) pushLog({ text: mission.tip, kind: 'good' }, 14);
  sfx.siren();
  canvas.focus({ preventScroll: true });
  G.say(`Mission started: ${mission.name}.`);
}
function showOver() {
  overShown = true; state = 'over';
  const win = sim.result === 'win', s = sim.stats || sim.summary();
  $('#overEye').textContent = mission.season ? `Fire Season · Day ${mission.day} · After-action report` : `Mission ${missionIdx + 1} · After-action report`;
  $('#overTitle').textContent = win ? (sim.stars === 3 ? 'Outstanding work' : 'Fire out') : 'Mission failed';
  $('#overReason').textContent = sim.reason;
  const st = $('#overStars'); st.replaceChildren();
  for (let k = 0; k < 3; k++) { const on = k < sim.stars; st.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="${on ? '#ffd23f' : 'rgba(255,255,255,.12)'}" stroke="${on ? '#8a5a00' : 'rgba(255,255,255,.3)'}" stroke-width="1.2"/></svg>`); }
  st.setAttribute('aria-label', `${sim.stars} of 3 stars`); st.setAttribute('role', 'img');
  const cells = [['Time', fmt(s.time)], ['Land burnt', `${s.burntPct}%`], ['Homes saved', `${s.saved} / ${s.houses}`], ['Residents safe', s.residents ? `${s.evacuated} / ${s.residents}` : 'none at home'], ['Spent', `$${s.spent.toLocaleString('en')}`], ['Units lost', String(s.unitsLost)]];
  $('#overStats').innerHTML = cells.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
  const gl = $('#overGoals'); gl.replaceChildren();
  for (const g of sim.goals) { const li = document.createElement('li'); const sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = g.state === 'ok' ? 'Met: ' : 'Missed: '; li.append(sr, `${g.text}${g.primary ? '' : ' (bonus)'}`); li.className = (g.primary ? '' : 'b ') + (g.state === 'ok' ? 'ok' : 'fail'); gl.append(li); }
  // progress
  if (mission.season) {
    if (win) { save.season.best = Math.max(save.season.best, mission.day); save.season.day = mission.day + 1; }
  } else if (win) save.stars[mission.id] = Math.max(save.stars[mission.id] || 0, sim.stars);
  persist();
  const next = $('#overNext');
  if (mission.season) { next.hidden = !win; next.textContent = 'Next day'; }
  else { next.hidden = !win || missionIdx >= CAMPAIGN.length - 1; next.textContent = 'Next mission'; }
  showUI();
  (next.hidden ? $('#overRetry') : next).focus({ preventScroll: true });
  if (win) sfx.win(); else sfx.lose();
  G.say(`${win ? 'Mission complete' : 'Mission failed'}. ${sim.reason} ${sim.stars} of 3 stars.`);
}
function toTitle() {
  state = 'title'; load(DEMO(), -1); showUI(); renderTitle();
  for (let k = 0; k < 600; k++) sim.stepOnce(); // let the demo fire get going
}
function renderTitle() {
  const n = unlockedCount(), done = CAMPAIGN.filter((m) => save.stars[m.id] > 0).length;
  const total = CAMPAIGN.reduce((s, m) => s + (save.stars[m.id] || 0), 0);
  $('#titleSub').textContent = done ? `Campaign: ${done} of ${CAMPAIGN.length} missions, ${total} stars · Fire Season best: day ${save.season.best || '–'}` : `${CAMPAIGN.length} missions and an endless fire season`;
  $('#play').textContent = done && done < CAMPAIGN.length ? 'Continue' : 'Play';
  void n;
}
function nextCampaignIdx() { for (let k = 0; k < CAMPAIGN.length; k++) if (!(save.stars[CAMPAIGN[k].id] > 0)) return k; return 0; }
function openMissions() {
  const grid = $('#mgrid'); grid.replaceChildren();
  const n = unlockedCount();
  CAMPAIGN.forEach((m, k) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mcard'; b.disabled = k >= n;
    const s = save.stars[m.id] || 0;
    b.innerHTML = `<small>${k + 1} · ${m.night ? 'NIGHT · ' : ''}${m.region.toUpperCase()}</small><b></b><span class="st" aria-label="${s} of 3 stars">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span>`;
    b.querySelector('b').textContent = k >= n ? 'Locked' : m.name;
    b.addEventListener('click', () => { $('#missions').hidden = true; openBrief(m, k); sfx.click(); });
    grid.append(b);
  });
  const s = document.createElement('button'); s.type = 'button'; s.className = 'mcard season';
  s.innerHTML = `<small>ENDLESS · SEEDED</small><b>Fire Season: day ${save.season.day}</b><span class="muted" style="font-size:.8rem">A new landscape every day, harder as the season goes on. Best: day ${save.season.best || '–'}</span>`;
  s.addEventListener('click', () => { $('#missions').hidden = true; openSeason(); sfx.click(); });
  grid.append(s);
  $('#missions').hidden = false; $('#title').hidden = true;
  (grid.querySelector('.mcard:not(:disabled)') || $('#missionsClose')).focus({ preventScroll: true });
}
function openSeason() { openBrief(seasonMission(save.season.seed, save.season.day), -1); }

// ---------------- UI wiring ----------------
const hudEl = $('#hud'), logEl = $('#log'), tray = $('#tray'), ordersEl = $('#orders'), tipEl = $('#tip');
let touchUI = coarse;
function showUI() {
  $('#title').hidden = state !== 'title';
  $('#brief').hidden = state !== 'brief';
  $('#over').hidden = state !== 'over';
  hudEl.hidden = !(state === 'play' || (state === 'over'));
  $('#menu').hidden = !menuOpen;
  if (state === 'title') renderTitle();
}
$('#play').addEventListener('click', () => { const k = nextCampaignIdx(); openBrief(CAMPAIGN[k], k); sfx.click(); });
$('#missionsBtn').addEventListener('click', () => { openMissions(); sfx.click(); });
$('#seasonBtn').addEventListener('click', () => { openSeason(); sfx.click(); });
$('#missionsClose').addEventListener('click', () => { $('#missions').hidden = true; if (state === 'title') $('#title').hidden = false; else if (state === 'over') { toTitle(); } $('#missionsBtn').focus({ preventScroll: true }); });
$('#briefGo').addEventListener('click', () => { startMission(); sfx.click(); });
$('#briefBack').addEventListener('click', () => { toTitle(); sfx.click(); $('#play').focus({ preventScroll: true }); });
$('#overRetry').addEventListener('click', () => { const m = mission, k = missionIdx; openBrief(m, k); });
$('#overNext').addEventListener('click', () => { if (mission.season) openSeason(); else openBrief(CAMPAIGN[missionIdx + 1], missionIdx + 1); });
$('#overMenu').addEventListener('click', () => { toTitle(); openMissions(); });
$('#menuBtn').addEventListener('click', () => openMenu());
$('#resume').addEventListener('click', () => closeMenu());
$('#restart').addEventListener('click', () => { closeMenu(); openBrief(mission, missionIdx); });
$('#quit').addEventListener('click', () => { closeMenu(); toTitle(); openMissions(); });
for (const id of ['#helpBtn', '#helpBtn2']) $(id).addEventListener('click', () => G.openHelp());
$('#goalsToggle').addEventListener('click', () => { const c = $('#goals').classList.toggle('closed'); $('#goalsToggle').setAttribute('aria-expanded', String(!c)); });
if (innerHeight < 460 || innerWidth < 620) { $('#goals').classList.add('closed'); $('#goalsToggle').setAttribute('aria-expanded', 'false'); }
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
for (const b of document.querySelectorAll('[data-speed]')) b.addEventListener('click', () => { setSpeed(Number(b.dataset.speed)); });
function setSpeed(s) { if (s > 0) lastSpeed = s; speed = s; renderSpeed(); sfx.click(); G.say(s ? `Speed ${s} times` : 'Fire paused. You can still give orders.'); }
function renderSpeed() { for (const b of document.querySelectorAll('[data-speed]')) b.setAttribute('aria-pressed', String(Number(b.dataset.speed) === speed)); $('#paused').hidden = !(speed === 0 && state === 'play'); }
function openMenu() { if (state !== 'play' || menuOpen) return; menuOpen = true; showUI(); $('#resume').focus({ preventScroll: true }); halt(); render(); audio.quiet(); }
function closeMenu() { if (!menuOpen) return; menuOpen = false; showUI(); canvas.focus({ preventScroll: true }); if (!G.paused()) loop(); }
for (const b of ordersEl.querySelectorAll('[data-cmd]')) b.addEventListener('click', () => command(b.dataset.cmd));
$('#mini').addEventListener('pointerdown', (e) => { if (!sim) return; const r = e.currentTarget.getBoundingClientRect(); cam.tx = clamp(((e.clientX - r.left) / r.width) * sim.W, 0, sim.W); cam.ty = clamp(((e.clientY - r.top) / r.height) * sim.H, 0, sim.H); e.preventDefault(); });

// ---- the dispatch tray ----
const cards = {};
function buildTray() {
  tray.replaceChildren(); for (const k in cards) delete cards[k];
  const start = new Set(mission.start || []);
  for (const t of [...TYPES, 'tanker']) {
    if (t === 'tanker' ? !sim.roster.tanker : !sim.roster[t] && !start.has(t)) continue;
    const el = document.createElement('div'); el.className = 'card'; el.dataset.type = t;
    const name = { engine: 'Engines', crew: 'Crews', dozer: 'Dozers', heli: 'Helis', bus: 'Buses', police: 'Police', tanker: 'Tanker' }[t];
    el.innerHTML = `<button type="button" class="pick">${ICON[t]}<span><b>0</b><small></small></span><i class="cd" style="width:0"></i></button><button type="button" class="add"></button>`;
    el.querySelector('small').textContent = name;
    const pick = el.querySelector('.pick'), add = el.querySelector('.add');
    pick.addEventListener('click', () => { if (t === 'tanker') { setMode(mode === 'tanker' ? 'select' : 'tanker'); return; } pickType(t); });
    add.addEventListener('click', () => { if (t === 'tanker') { setMode('tanker'); return; } if (sim.dispatch(t)) { sfx.siren(); G.say(`${UNIT[t].name} dispatched.`); } updateTray(); });
    tray.append(el); cards[t] = { el, pick, add, n: el.querySelector('b'), cd: el.querySelector('.cd') };
  }
  updateTray();
}
let lastPick = { t: '', at: 0 };
function pickType(t) {
  const us = sim.units.filter((u) => u.type === t);
  if (!us.length) { if (sim.canDispatch(t) === 'ok') pushLog({ text: `No ${UNIT[t].plural.toLowerCase()} on scene yet. Press + to dispatch one.`, kind: 'info' }, 5); return; }
  const now = performance.now();
  const allSel = us.every((u) => selected.has(u.id)) && selected.size === us.length;
  if (allSel && lastPick.t === t && now - lastPick.at < 600) centerOn(us);
  selected.clear(); for (const u of us) selected.add(u.id);
  lastPick = { t, at: now }; sfx.select(t); onSelection();
}
function updateTray() {
  if (!sim) return;
  for (const [t, c] of Object.entries(cards)) {
    if (t === 'tanker') {
      const left = sim.roster.tanker - sim.tankerUses, ok = sim.canDispatch('tanker');
      c.n.textContent = left; c.add.textContent = sim.tankerCd > 0 ? `${Math.ceil(sim.tankerCd)} s` : left > 0 ? `$${TANKER.cost}` : 'none';
      c.add.disabled = ok !== 'ok'; c.pick.disabled = ok !== 'ok' && mode !== 'tanker';
      c.cd.style.width = sim.tankerCd > 0 ? `${(1 - sim.tankerCd / TANKER.cooldown) * 100}%` : '0';
      c.el.classList.toggle('armed', mode === 'tanker');
      c.pick.setAttribute('aria-label', `Air tanker: ${left} drops left. ${ok === 'ok' ? 'Press to set a drop line' : ok === 'cooldown' ? 'Reloading' : ok === 'money' ? 'Not enough budget' : 'None left'}`);
      continue;
    }
    const on = sim.units.filter((u) => u.type === t).length, pend = sim.pending.filter((p) => p.type === t).length;
    c.n.textContent = on + (pend ? `+${pend}` : '');
    const ok = sim.canDispatch(t), left = sim.roster[t] - (sim.dispatched[t] || 0);
    c.add.disabled = ok !== 'ok'; c.add.textContent = left <= 0 ? 'none left' : `+ $${UNIT[t].cost}`;
    c.add.setAttribute('aria-label', left <= 0 ? `No more ${UNIT[t].plural.toLowerCase()} to call` : `Dispatch a ${UNIT[t].name.toLowerCase()} for $${UNIT[t].cost}, ${left} on call`);
    c.pick.setAttribute('aria-label', `${UNIT[t].plural}: ${on} on scene. Select them`);
    const any = sim.units.some((u) => u.type === t && selected.has(u.id));
    c.el.classList.toggle('sel', any);
  }
  $('#mMoney').textContent = `$${sim.money.toLocaleString('en')}`;
}
// ---- goals panel ----
function buildGoals() {
  const ul = $('#goalList'); ul.replaceChildren();
  for (const g of sim.goals) { const li = document.createElement('li'); li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = g.text; if (!g.primary) li.classList.add('bonus'); ul.append(li); g.el = li; }
  $('#mRegion').textContent = mission.season ? `Fire Season · Day ${mission.day}` : `Mission ${missionIdx + 1} · ${mission.region}`;
  $('#mName').textContent = mission.name;
}
function updateGoals() {
  let ok = 0;
  for (const g of sim.goals) { if (!g.el) continue; g.el.className = (g.primary ? '' : 'bonus ') + (g.state === 'ok' ? 'ok' : g.state === 'fail' ? 'fail' : ''); g.el.querySelector('i').textContent = g.state === 'ok' ? '✓' : g.state === 'fail' ? '✗' : ''; if (g.primary && g.state !== 'fail') ok++; }
  const lost = sim.houses.filter((o) => o.kind !== 'barn' && o.state === 'lost').length, home = sim.houses.reduce((s, o) => s + o.residents, 0);
  $('#tHomes').innerHTML = `${ICON.house}${sim.housesTotal - lost}/${sim.housesTotal}`;
  $('#tRes').innerHTML = sim.residents0 ? `${ICON.person}${home} home` : '';
  $('#tFire').innerHTML = `${ICON.flame}${sim.burningList().length}`;
  $('#goalsCount').textContent = `${ok}/${sim.goals.filter((g) => g.primary).length}`;
  $('#mClock').textContent = `${fmt(sim.t)} / ${fmt(sim.limit)}`;
}
// ---- radio log ----
const logItems = [];
function pushLog(m, life = 7) {
  const d = document.createElement('div'); d.className = m.kind || 'info'; d.textContent = m.text;
  if (m.x !== undefined) { d.title = 'Show on the map'; d.addEventListener('click', () => { cam.tx = m.x; cam.ty = m.y; }); }
  logEl.prepend(d); logItems.push({ d, t: life });
  while (logEl.children.length > 3) logEl.lastChild.remove();
}
// ---- selection and orders ----
function selUnits() { return sim ? sim.units.filter((u) => selected.has(u.id)) : []; }
function onSelection() {
  for (const u of sim.units) u.sel = selected.has(u.id);
  const us = selUnits();
  ordersEl.hidden = !us.length || state !== 'play';
  if (!us.length) { if (mode !== 'tanker') setMode('select'); updateTray(); return; }
  const has = (t) => us.some((u) => u.type === t);
  const actT = has('engine') && !has('heli') && !has('crew') ? 'Spray' : has('heli') && !has('engine') && !has('crew') ? 'Drop water' : has('crew') && !has('engine') && !has('heli') ? 'Beat out' : has('engine') || has('heli') || has('crew') ? 'Attack' : 'Evacuate';
  $('#actLabel').textContent = actT;
  ordersEl.querySelector('[data-cmd=line]').hidden = !(has('crew') || has('dozer'));
  ordersEl.querySelector('[data-cmd=refill]').hidden = !(has('engine') || has('heli'));
  ordersEl.querySelector('[data-cmd=act]').hidden = !(has('engine') || has('heli') || has('crew') || has('bus') || has('police'));
  if (mode === 'line' && !(has('crew') || has('dozer'))) setMode('select');
  updateSelInfo(); updateTray();
}
function updateSelInfo() {
  const us = selUnits(); if (!us.length) return;
  if (us.length === 1) {
    const u = us[0]; $('#selName').textContent = u.name;
    $('#selState').textContent = statusOf(u);
  } else {
    const c = {}; for (const u of us) c[u.type] = (c[u.type] || 0) + 1;
    $('#selName').textContent = `${us.length} units`;
    $('#selState').textContent = Object.entries(c).map(([t, n]) => `${n} ${n === 1 ? UNIT[t].name.toLowerCase() : UNIT[t].plural.toLowerCase()}`).join(', ');
  }
}
function statusOf(u) {
  const j = u.job, w = UNIT[u.type].water ? ` · water ${u.type === 'heli' ? (u.water >= 1 ? 'full' : 'empty') : Math.round(u.water) + '%'}` : '';
  const hp = u.hp < UNIT[u.type].hp ? ` · ${Math.round(u.hp / UNIT[u.type].hp * 100)}% fit` : '';
  if (!j) return 'Standing by' + w + hp;
  const k = { move: 'Moving', return: 'Returning to station', refill: u.mode === 'fill' ? 'Refilling' : 'Going for water', spray: u.spraying >= 0 ? 'Spraying' : 'Moving to spray', fight: u.spraying >= 0 ? 'Beating out flames' : 'Moving to the flames', drop: 'Bucket run', line: `Cutting line ${j.k}/${j.cells.length}`, evac: u.mode === 'safe' ? `Driving ${u.cargo} to safety` : u.mode === 'load' ? `Loading residents (${u.cargo})` : 'Going to collect residents' }[j.kind] || j.kind;
  return k + w + hp;
}
const MODE_TIP = { move: 'Tap or click where to go', act: 'Tap or click a spot to attack or soak it', line: 'Drag along the ground to draw the firebreak', tanker: 'Drag across the map to set the retardant line, or tap for a line across the wind' };
function setMode(m) {
  document.body.classList.toggle('touch', touchUI);
  if (m === 'line' && !selUnits().some((u) => u.type === 'crew' || u.type === 'dozer')) { pushLog({ text: 'Select a hand crew or dozer first, then cut a line.', kind: 'info' }, 4); m = 'select'; }
  if (m === 'tanker' && sim && sim.canDispatch('tanker') !== 'ok') { const why = sim.canDispatch('tanker'); pushLog({ text: why === 'cooldown' ? `The tanker is reloading: ${Math.ceil(sim.tankerCd)} s.` : why === 'money' ? 'Not enough budget for a tanker drop.' : 'No tanker drops left.', kind: 'warn' }, 4); m = 'select'; }
  mode = m;
  for (const b of ordersEl.querySelectorAll('[data-cmd]')) if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(b.dataset.cmd === m));
  tipEl.hidden = !MODE_TIP[m]; tipEl.textContent = (MODE_TIP[m] || '') + (MODE_TIP[m] && !touchUI ? ' · Esc cancels' : '');
  if (cards.tanker) cards.tanker.el.classList.toggle('armed', m === 'tanker');
  view.showDrag(null); view.showRibbon(null);
}
function command(cmd) {
  if (!sim || state !== 'play') return;
  const ids = [...selected];
  if (cmd === 'move' || cmd === 'act' || cmd === 'line') { setMode(mode === cmd ? 'select' : cmd); sfx.click(); return; }
  if (!ids.length) return;
  const n = sim.order(ids, cmd === 'return' ? 'return' : cmd, 0, 0);
  if (n) { sfx.order(); G.say(cmd === 'stop' ? 'Units stopped.' : cmd === 'refill' ? 'Going to refill.' : 'Recalled to the station.'); }
}
function orderAt(x, y) {
  const ids = [...selected]; if (!ids.length) return;
  let res;
  if (mode === 'move') res = sim.order(ids, 'move', x, y) ? ['move'] : [];
  else if (mode === 'act') {
    res = [];
    for (const u of selUnits()) {
      const k = u.type === 'engine' ? 'spray' : u.type === 'heli' ? 'drop' : u.type === 'crew' ? 'fight' : null;
      if (k) { sim.order([u.id], k, x, y); res.push(k); }
      else res.push(...sim.act([u.id], x, y));
    }
  } else res = sim.act(ids, x, y);
  setMode('select');
  if (res.length) {
    sfx.order();
    ping.position.set(x, view.V.surf(x, y) + 0.08, y); ping.visible = true; ping.userData.t = 0;
    ping.material.color.setHex(res.includes('spray') || res.includes('drop') || res.includes('fight') ? 0xff8a4c : res.includes('evac') ? 0x7fb2ff : res.includes('refill') ? 0x6fd3ff : 0x7cfc4a);
    const words = { move: 'moving', spray: 'spraying', drop: 'dropping water', fight: 'attacking the flames', evac: 'evacuating', refill: 'refilling' };
    G.say(`Order: ${[...new Set(res)].map((r) => words[r] || r).join(', ')}.`);
  }
}
function centerOn(us) { if (!us.length) return; cam.tx = us.reduce((s, u) => s + u.x, 0) / us.length; cam.ty = us.reduce((s, u) => s + u.y, 0) / us.length; }

// ---------------- input ----------------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), V3 = new THREE.Vector3(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function groundAt(sx, sy) { if (!view || !view.V) return null; ndc.set((sx / innerWidth) * 2 - 1, -(sy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); return view.groundAt(ray.ray); }
function planeAt(sx, sy) { ndc.set((sx / innerWidth) * 2 - 1, -(sy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); plane.constant = -cam.gy; return ray.ray.intersectPlane(plane, V3) ? { x: V3.x, y: V3.z } : null; }
function screenOf(x, y, z) { V3.set(x, z, y).project(camera); return { x: (V3.x * 0.5 + 0.5) * innerWidth, y: (1 - (V3.y * 0.5 + 0.5)) * innerHeight, front: V3.z < 1 }; }
function unitAt(sx, sy, r) {
  let best = null, bd = r;
  for (const u of sim.units) { const p = screenOf(u.x, u.y, view.V.surf(u.x, u.y) + (u.type === 'heli' ? u.z : 0.3)); if (!p.front) continue; const d = Math.hypot(p.x - sx, p.y - sy); if (d < bd) { bd = d; best = u; } }
  return best;
}
const ptrs = new Map(); let gesture = null;
const boxEl = $('#boxsel');
canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'play') return;
  canvas.focus({ preventScroll: true });
  try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (e.pointerType !== 'mouse' && !touchUI) { touchUI = true; setMode(mode); }
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    gesture = { kind: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, dist0: cam.tdist, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
    view.showDrag(null); view.showRibbon(null); boxEl.hidden = true;
    return;
  }
  if (ptrs.size > 2) return;
  const g0 = groundAt(e.clientX, e.clientY);
  const base = { sx: e.clientX, sy: e.clientY, lx: e.clientX, ly: e.clientY, moved: false, t: performance.now(), shift: e.shiftKey };
  if (e.pointerType === 'mouse' && e.button === 1) gesture = { kind: 'pan', ...base, moved: true };
  else if (e.pointerType === 'mouse' && e.button === 2) gesture = { kind: 'rclick', ...base };
  else if (mode === 'line') gesture = { kind: 'line', ...base, pts: g0 ? [[g0.x, g0.y]] : [] };
  else if (mode === 'tanker') gesture = { kind: 'tanker', ...base, a: g0, b: g0 };
  else gesture = { kind: e.pointerType === 'mouse' ? 'lclick' : 'tap', ...base };
  e.preventDefault();
});
canvas.addEventListener('pointermove', (e) => {
  const p = ptrs.get(e.pointerId);
  if (!p) { if (e.pointerType === 'mouse' && state === 'play' && sim) canvas.style.cursor = unitAt(e.clientX, e.clientY, 22) ? 'pointer' : mode !== 'select' ? 'crosshair' : 'default'; return; }
  p.x = e.clientX; p.y = e.clientY;
  if (!gesture) return;
  if (gesture.kind === 'pinch') {
    if (ptrs.size < 2) return;
    const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y) || 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    cam.tdist = cam.dist = clamp(gesture.dist0 * (gesture.d0 / d), 12, sim.W * 1.25);
    panBy(gesture.mx, gesture.my, mx, my); gesture.mx = mx; gesture.my = my;
    return;
  }
  const dx = e.clientX - gesture.sx, dy = e.clientY - gesture.sy;
  if (!gesture.moved && Math.hypot(dx, dy) > (e.pointerType === 'mouse' ? 6 : 12)) gesture.moved = true;
  if (gesture.kind === 'line') {
    const g = groundAt(e.clientX, e.clientY); if (!g) return;
    const L = gesture.pts[gesture.pts.length - 1];
    if (!L || Math.hypot(g.x - L[0], g.y - L[1]) > 0.6) { gesture.pts.push([g.x, g.y]); view.showDrag(gesture.pts); }
  } else if (gesture.kind === 'tanker') {
    const g = groundAt(e.clientX, e.clientY); if (!g || !gesture.a) return;
    gesture.b = g; view.showRibbon(gesture.a.x, gesture.a.y, g.x, g.y, TANKER.len);
  } else if (gesture.kind === 'lclick' && gesture.moved) {
    boxEl.hidden = false; const x0 = Math.min(gesture.sx, e.clientX), y0 = Math.min(gesture.sy, e.clientY);
    Object.assign(boxEl.style, { left: x0 + 'px', top: y0 + 'px', width: Math.abs(dx) + 'px', height: Math.abs(dy) + 'px' });
  } else if ((gesture.kind === 'tap' || gesture.kind === 'rclick' || gesture.kind === 'pan') && gesture.moved) {
    panBy(gesture.lx, gesture.ly, e.clientX, e.clientY);
  }
  gesture.lx = e.clientX; gesture.ly = e.clientY;
});
function panBy(x0, y0, x1, y1) { const a = planeAt(x0, y0), b = planeAt(x1, y1); if (!a || !b) return; cam.tx = cam.x = clamp(cam.x + a.x - b.x, 0, sim.W); cam.ty = cam.y = clamp(cam.y + a.y - b.y, 0, sim.H); }
function endPtr(e) {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.delete(e.pointerId);
  const g = gesture;
  if (g && g.kind === 'pinch') { if (!ptrs.size) gesture = null; return; }
  gesture = null;
  if (!g || state !== 'play' || e.type === 'pointercancel') { boxEl.hidden = true; view.showDrag(null); view.showRibbon(null); return; }
  if (g.kind === 'line') {
    view.showDrag(null);
    if (g.pts.length >= 2) { const n = sim.line([...selected], g.pts); if (n) { sfx.order(); G.say(`Firebreak ordered: ${n} cells.`); } }
    else if (g.pts.length === 1 && !g.moved) return; // a tap in line mode: keep waiting for a drag
    setMode('select'); return;
  }
  if (g.kind === 'tanker') {
    view.showRibbon(null);
    if (g.a) { const b = g.moved && g.b ? g.b : g.a; if (sim.tanker(g.a.x, g.a.y, b.x, b.y)) { sfx.tanker(); G.say('Air tanker inbound.'); } }
    setMode('select'); updateTray(); return;
  }
  if (g.kind === 'lclick' && g.moved) {
    boxEl.hidden = true;
    const x0 = Math.min(g.sx, e.clientX), x1 = Math.max(g.sx, e.clientX), y0 = Math.min(g.sy, e.clientY), y1 = Math.max(g.sy, e.clientY);
    if (!g.shift) selected.clear();
    for (const u of sim.units) { const p = screenOf(u.x, u.y, view.V.surf(u.x, u.y) + 0.3); if (p.front && p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1) selected.add(u.id); }
    if (selected.size) sfx.select(selUnits()[0].type);
    onSelection(); return;
  }
  if (g.moved) return;
  const hit = unitAt(e.clientX, e.clientY, g.kind === 'tap' ? 34 : 24), gp = groundAt(e.clientX, e.clientY);
  if (g.kind === 'rclick') { if (gp) orderAt(gp.x, gp.y); return; }
  if (g.kind === 'lclick') {
    if (hit && mode === 'select') { if (g.shift) { if (selected.has(hit.id)) selected.delete(hit.id); else selected.add(hit.id); } else { selected.clear(); selected.add(hit.id); } sfx.select(hit.type); onSelection(); return; }
    if ((mode === 'move' || mode === 'act') && gp) { orderAt(gp.x, gp.y); return; }
    if (!g.shift) { selected.clear(); onSelection(); }
    return;
  }
  // touch tap: units select, ground orders the selection
  if (hit && mode === 'select') { selected.clear(); selected.add(hit.id); sfx.select(hit.type); onSelection(); return; }
  if (gp && selected.size) { orderAt(gp.x, gp.y); return; }
  if (gp && !selected.size) {
    const o = sim.houses.find((q) => q.residents > 0 && Math.hypot(q.x - gp.x, q.y - gp.y) < 1.5);
    pushLog({ text: o ? 'People live here. Select a bus or police car, then tap the house.' : 'Tap a unit or a card below to select it, then tap where it should go.', kind: 'info' }, 4);
  }
}
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('wheel', (e) => { if (state !== 'play' || !sim) return; e.preventDefault(); const k = Math.exp(clamp(e.deltaY, -120, 120) * 0.0022); cam.tdist = clamp(cam.tdist * k, 12, sim.W * 1.25); }, { passive: false });
const held = {};
const PAN = { ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 's2', S: 's2', ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r' };
G.onKey((e) => {
  if (!$('#missions').hidden && e.key === 'Escape') { $('#missions').hidden = true; if (state === 'title') $('#title').hidden = false; return; }
  if (menuOpen) { if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { e.preventDefault(); closeMenu(); } return; }
  if (state === 'brief' && e.key === 'Escape') { toTitle(); return; }
  if (state !== 'play') return;
  const k = e.key, mod = e.ctrlKey || e.metaKey;
  if (mod && !/^Digit[1-9]$/.test(e.code)) return;
  if (PAN[k] && !mod) { held[PAN[k]] = 1; e.preventDefault(); return; }
  if (/^Digit[1-9]$/.test(e.code)) {
    const n = e.code.slice(5);
    if (mod || e.shiftKey) { if (selected.size) { groups[n] = [...selected]; pushLog({ text: `Group ${n} saved (${selected.size} units).`, kind: 'info' }, 3); } e.preventDefault(); return; }
    const ids = (groups[n] || []).filter((id) => sim.units.some((u) => u.id === id));
    if (ids.length) { const same = ids.length === selected.size && ids.every((id) => selected.has(id)); selected.clear(); ids.forEach((id) => selected.add(id)); if (same) centerOn(selUnits()); sfx.select(selUnits()[0].type); onSelection(); }
    return;
  }
  if (e.repeat) return;
  if (k === ' ') { e.preventDefault(); setSpeed(speed ? 0 : lastSpeed || 1); return; }
  if (k === '+' || k === '=') { setSpeed(speed >= 4 ? 4 : speed === 0 ? lastSpeed : speed * 2); return; }
  if (k === '-' || k === '_') { setSpeed(speed <= 1 ? (speed === 0 ? 0 : 1) : speed / 2); return; }
  if (k === 'Escape') { if (mode !== 'select') setMode('select'); else if (selected.size) { selected.clear(); onSelection(); } else openMenu(); return; }
  if (k === 'p' || k === 'P') { openMenu(); return; }
  const lk = k.toLowerCase();
  if (lk === 'm') command('move'); else if (lk === 'f') command('act'); else if (lk === 'l') command('line'); else if (lk === 'r') command('refill'); else if (lk === 'b') command('return'); else if (lk === 'h') command('stop');
  else if (lk === 't') setMode(mode === 'tanker' ? 'select' : 'tanker');
  else if (lk === 'c') centerOn(selUnits());
  else if (lk === 'q' || lk === 'e') { /* reserved */ }
}, { mods: true });
addEventListener('keyup', (e) => { if (PAN[e.key]) held[PAN[e.key]] = 0; });
addEventListener('blur', () => { for (const k in held) held[k] = 0; });

// ---------------- per-frame update ----------------
let hudT = 0, miniT = 0, lightT = 0, ambT = 0;
const camRight = new THREE.Vector3(), camUp = new THREE.Vector3();
function update(dt) {
  if (!sim) return;
  // sim events: sounds, effects, radio
  for (const ev of sim.takeEvents()) {
    if (state === 'title') continue;
    if (ev.type === 'msg') { if (state === 'play') { pushLog(ev, ev.kind === 'alert' ? 9 : 7); sfx.radio(ev.kind); if (ev.kind === 'alert') G.say(ev.text); } }
    else if (ev.type === 'drop') { sfx.drop(); burstDrop(ev.x, ev.y); }
    else if (ev.type === 'tanker') sfx.tanker();
    else if (ev.type === 'house' && sim.houses[ev.id].state === 'burning') sfx.house();
    else if (ev.type === 'lightning') { sfx.thunder(); if (!G.reduced) flash = 1; }
    else if (ev.type === 'spot') sfx.ignite();
    else if (ev.type === 'scoop') { for (let k = 0; k < 30; k++) drops.emit(ev.x + (fxr() - 0.5), view.V.surf(ev.x, ev.y) + 0.1, ev.y + (fxr() - 0.5), (fxr() - 0.5) * 2, 2 + fxr() * 2, (fxr() - 0.5) * 2, 0.14, 0.2, 0.7, 0.85, 0.93, 1, 0.8, -8); }
    else if (ev.type === 'arrive') sfx.siren();
  }
  if (state === 'title' && (sim.result || sim.t > 330)) { load(DEMO(), -1); for (let k = 0; k < 600; k++) sim.stepOnce(); }
  if (state === 'play' && sim.result && !overShown) { endT += dt; if (endT > 2.4) showOver(); }
  // camera
  const panSp = cam.dist * 0.9 * dt;
  if (state === 'play') { cam.tx = clamp(cam.tx + ((held.r || 0) - (held.l || 0)) * panSp, 0, sim.W); cam.ty = clamp(cam.ty + ((held.s2 || 0) - (held.u || 0)) * panSp, 0, sim.H); }
  if ((state === 'title' || state === 'brief') && !G.reduced) { cam.orbit += dt * 0.05; }
  cam.x = damp(cam.x, cam.tx, 8, dt); cam.y = damp(cam.y, cam.ty, 8, dt); cam.dist = damp(cam.dist, cam.tdist, 8, dt);
  cam.gy = damp(cam.gy, view.V.surf(cam.x, cam.y), 3, dt);
  const portrait = camera.aspect < 0.85;
  let dist = cam.dist * (portrait ? 1.35 : 1), pitch = 0.98 - (cam.dist < 25 ? (25 - cam.dist) * 0.008 : 0), yaw = 0, tx = cam.x, ty = cam.y;
  if (state === 'title') { pitch = 0.62; yaw = Math.sin(cam.orbit) * 0.5 + 0.25; dist = sim.W * (portrait ? 0.95 : 0.62); tx = sim.W * 0.5; ty = sim.H * 0.55; }
  else if (state === 'brief') { pitch = 0.8; yaw = Math.sin(cam.orbit * 1.6) * 0.35; dist = sim.W * (portrait ? 1.05 : 0.78); tx = sim.W * 0.5; ty = sim.H * 0.52; }
  camera.position.set(tx + Math.sin(yaw) * Math.cos(pitch) * dist, cam.gy + Math.sin(pitch) * dist, ty + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(tx, cam.gy, ty);
  camera.updateMatrixWorld();
  camRight.setFromMatrixColumn(camera.matrixWorld, 0); camUp.setFromMatrixColumn(camera.matrixWorld, 1);
  // shadows follow what we see
  const half = clamp(dist * 0.55, 14, sim.W * 0.8);
  sun.target.position.set(tx, 0, ty); sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 80);
  const sc = sun.shadow.camera;
  if (Math.abs(sc.right - half) > half * 0.06) { sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix(); }
  // fog, haze and the sky darken with smoke
  const burning = sim.burningList().length, haze = clamp(burning / 500, 0, 0.55);
  BG.copy(SKY).lerp(night ? NIGHT_SMOKE : SMOKE, haze);
  if (flash > 0) { BG.lerp(new THREE.Color(0xdde6ff), flash * 0.6); flash = Math.max(0, flash - dt * 3); }
  renderer.setClearColor(BG); scene.fog.color.copy(BG);
  scene.fog.near = dist * 1.3; scene.fog.far = dist * 3.4 + 40;
  const opts = { unitScale: clamp(cam.dist / 42, 1, 2.3), small: touchUI && innerHeight < 520, showGauges: true, protectLodge: (mission.goals || []).some((g) => g.kind === 'protect') };
  view.update(dt, time, camera, opts);
  updateFx(dt, opts);
  if ((lightT -= dt) <= 0) { lightT = 0.3; placeLights(); }
  for (const l of fireLights) { l.intensity = damp(l.intensity, l.userData.i, 3, dt) * (0.9 + 0.1 * Math.sin(time * 13 + l.userData.x)); l.position.set(l.userData.x, view.V.surf(l.userData.x, l.userData.y) + 2.6, l.userData.y); }
  if (ping.userData.t < 0.6) { ping.userData.t += dt; const k = ping.userData.t / 0.6; ping.scale.setScalar(1 + k * 1.6); ping.material.opacity = 1 - k; } else ping.visible = false;
  for (let k = logItems.length - 1; k >= 0; k--) { const it = logItems[k]; it.t -= dt; if (it.t < 0.8) it.d.classList.add('fade'); if (it.t <= 0) { it.d.remove(); logItems.splice(k, 1); } }
  if (state === 'play' && (hudT -= dt) <= 0) { hudT = 0.15; updateHud(); }
  if (state === 'play' && (miniT -= dt) <= 0) { miniT = 0.25; mini.draw(sim, viewPoly(), selected, time); }
  if ((ambT -= dt) <= 0) {
    ambT = 0.2;
    const sprayN = sim.units.filter((u) => u.spraying >= 0 && u.type === 'engine').length, helis = sim.units.filter((u) => u.type === 'heli').length;
    audio.ambience(state === 'play' || state === 'title' ? clamp(burning / 260, 0, 1) * (state === 'title' ? 0.5 : 1) : 0, sim.weather.speed, sprayN, helis);
  }
}
let flash = 0;
function viewPoly() { const c = [[0, 0], [innerWidth, 0], [innerWidth, innerHeight], [0, innerHeight]].map(([x, y]) => planeAt(x, y)); return c.every(Boolean) ? c.map((p) => [p.x, p.y]) : null; }
function updateHud() {
  updateGoals(); updateTray(); if (selected.size) updateSelInfo();
  // units may have been lost
  for (const id of [...selected]) if (!sim.units.some((u) => u.id === id)) selected.delete(id);
  if (!selected.size && !ordersEl.hidden) onSelection();
  for (const u of sim.units) u.sel = selected.has(u.id);
  const w = sim.weather, brg = ((w.dir * 180) / Math.PI + 90 + 360) % 360;
  $('#dialArrow').style.transform = `rotate(${brg.toFixed(1)}deg)`;
  $('#wSpd').textContent = Math.round(w.speed * (1 + w.gust));
  $('#wDir').textContent = `to the ${compass(w.dir)}`;
  $('#wHum').textContent = w.rain > 0.05 ? 'Raining' : `Humidity ${Math.round(w.hum)}%`;
  $('#wHum').className = w.rain > 0.05 ? 'rain' : '';
  $('#wx').setAttribute('aria-label', `Wind ${Math.round(w.speed)} metres per second blowing to the ${compass(w.dir)}, humidity ${Math.round(w.hum)} percent${w.rain > 0.05 ? ', raining' : ''}`);
}
// fire tongues on burning cells, smoke, sparks, water, dust, retardant and rain
function updateFx(dt, opts) {
  const V = view.V, W = sim.W, type = sim.map.type, w = sim.weather, ws = w.speed * (1 + w.gust), wdx = Math.cos(w.dir), wdz = Math.sin(w.dir);
  flames.uniforms.uTime.value = time; flames.uniforms.uRight.value.set(camRight.x, 0, camRight.z).normalize();
  flames.uniforms.uWind.value.set(wdx * ws * 0.05, wdz * ws * 0.05);
  for (const p of [smoke, glow, drops]) { p.uniforms.uRight.value.copy(camRight); p.uniforms.uUp.value.copy(camUp); p.uniforms.uTime.value = time; }
  const poly = viewPoly();
  let vx0 = 0, vx1 = W, vy0 = 0, vy1 = sim.H;
  if (poly) { vx0 = Math.min(...poly.map((p) => p[0])) - 3; vx1 = Math.max(...poly.map((p) => p[0])) + 3; vy0 = Math.min(...poly.map((p) => p[1])) - 4; vy1 = Math.max(...poly.map((p) => p[1])) + 3; }
  const list = sim.burningList();
  flames.begin();
  let vis = 0; for (const i of list) { const x = i % W, y = (i / W) | 0; if (x >= vx0 && x <= vx1 && y >= vy0 && y <= vy1) vis++; }
  const per = Math.min(1, flames.max / Math.max(1, vis * 2.4));
  for (const i of list) {
    if (sim.fire[i] !== 1) continue;
    const x = i % W, y = (i / W) | 0;
    if (x < vx0 || x > vx1 || y < vy0 || y > vy1) continue;
    const t = type[i], h = sim.heat[i], cr = sim.crown[i];
    let n = 2, fw = 0.85, fh = 0.95, base = 0;
    if (t === T.BRUSH) { fw = 1.05; fh = 1.35; }
    else if (t === T.FOREST) { fw = 1.15; fh = 1.8; base = 0.15; if (cr) { fh = 2.9; fw = 1.4; base = 0.45; } }
    else if (t === T.HOUSE) { n = 3; fw = 1.35; fh = 2.3; base = 0.15; }
    else if (t === T.TOWN) { fw = 0.7; fh = 0.8; }
    for (let k = 0; k < n; k++) {
      if (per < 1 && hashf(i, k, 7) > per) continue;
      const jx = x + 0.15 + hashf(i, k, 1) * 0.7, jz = y + 0.15 + hashf(i, k, 2) * 0.7, s = 0.7 + hashf(i, k, 3) * 0.6;
      if (!flames.add(jx, V.surf(jx, jz) + base * s - 0.05, jz, fw * s * (0.65 + h * 0.4), fh * s * (0.3 + h * 0.8), hashf(i, k, 4))) break;
    }
  }
  flames.end();
  const drift = 0.11 * ws, dwx = wdx * drift, dwz = wdz * drift;
  // smoke: rate follows the fire, capped by the pool
  if (list.length) {
    let n = Math.min(list.length * 0.4, 90) * dt * (smoke.max / 800);
    for (; n > 0; n--) {
      if (n < 1 && fxr() > n) break;
      const i = list[(fxr() * list.length) | 0]; if (sim.fire[i] !== 1) continue;
      const x = (i % W) + 0.2 + fxr() * 0.6, y = ((i / W) | 0) + 0.2 + fxr() * 0.6, h = sim.heat[i], tall = type[i] === T.FOREST || type[i] === T.HOUSE;
      const c = night ? 0.2 + fxr() * 0.1 : 0.46 + fxr() * 0.2, warm = night ? 0.06 : 0.02;
      smoke.emit(x, V.surf(x, y) + (tall ? 1.4 : 0.7), y, dwx * 0.5, 0.8 + fxr() * 0.7 + h * 0.5, dwz * 0.5, 1 + h * 0.6, 0.75 + fxr() * 0.45, 6 + fxr() * 4, c + warm, c, c - warm, night ? 0.5 : 0.44, 0.08, 0.3);
      if ((h > 0.8 || sim.crown[i]) && fxr() < 0.5) glow.emit(x, V.surf(x, y) + 0.6, y, dwx * 0.6 + (fxr() - 0.5), 1.4 + fxr() * 2.2, dwz * 0.6 + (fxr() - 0.5), 0.09 + fxr() * 0.07, -0.02, 1 + fxr() * 1.6, 1, 0.55, 0.16, 1, -0.4, 0.6);
    }
  }
  // embers in flight (spotting)
  for (const e of sim.embers) {
    const k = e.t / e.T, x = e.x0 + (e.x1 - e.x0) * k, y = e.y0 + (e.y1 - e.y0) * k, z = V.surf(x, y) + 0.6 + Math.sin(Math.PI * k) * (1.5 + e.T * 1.2);
    glow.emit(x, z, y, 0, 0, 0, 0.26, -0.2, 0.35, 1, 0.62, 0.2, 1);
  }
  // units: water jets, beating, dust, rotor wash
  for (const u of sim.units) {
    const gy = V.surf(u.x, u.y), road = type[sim.cellOf(u.x, u.y)] === T.ROAD;
    if (u.spraying >= 0 && u.type === 'engine') {
      const nx = u.x + Math.cos(u.hd) * 0.25, nz = u.y + Math.sin(u.hd) * 0.25, ny = gy + 0.62 * opts.unitScale;
      for (let k = 0; k < Math.ceil(dt * 160); k++) {
        const tx = u.sprayX + (fxr() - 0.5) * 1.2, tz = u.sprayY + (fxr() - 0.5) * 1.2, T2 = 0.5 + fxr() * 0.12, ty = V.surf(tx, tz) + 0.1;
        drops.emit(nx, ny, nz, (tx - nx) / T2, (ty - ny + 4.5 * T2 * T2) / T2, (tz - nz) / T2, 0.09 + fxr() * 0.07, 0.25, T2, 0.82, 0.92, 1, 0.85, -9);
      }
      if (sim.fire[u.spraying] === 1 && fxr() < dt * 14) smoke.emit(u.sprayX, V.surf(u.sprayX, u.sprayY) + 0.4, u.sprayY, dwx * 0.4, 1 + fxr(), dwz * 0.4, 0.6, 0.9, 2.2, 0.9, 0.92, 0.95, 0.45, 0.1, 0.5);
    } else if (u.spraying >= 0 && u.type === 'crew' && fxr() < dt * 10) {
      smoke.emit(u.sprayX + (fxr() - 0.5) * 0.6, V.surf(u.sprayX, u.sprayY) + 0.2, u.sprayY + (fxr() - 0.5) * 0.6, 0, 0.8, 0, 0.35, 0.6, 1.4, 0.5, 0.46, 0.42, 0.5, 0.2, 1);
      if (fxr() < 0.2) sfx.chop();
    }
    if (u.cutting && fxr() < dt * (u.type === 'dozer' ? 22 : 8)) drops.emit(u.x + (fxr() - 0.5) * 0.5, gy + 0.15, u.y + (fxr() - 0.5) * 0.5, (fxr() - 0.5) * 1.5, 0.8 + fxr(), (fxr() - 0.5) * 1.5, 0.22, 0.7, 0.7, 0.62, 0.5, 0.34, 0.6, -1, 1.5);
    if (u.moving && u.type !== 'heli' && !road && u.type !== 'crew' && fxr() < dt * 12) drops.emit(u.x - Math.cos(u.hd) * 0.4, gy + 0.12, u.y - Math.sin(u.hd) * 0.4, (fxr() - 0.5), 0.5 + fxr() * 0.4, (fxr() - 0.5), 0.2, 0.8, 0.8, 0.72, 0.62, 0.46, 0.45, -0.5, 1.5);
    if (u.type === 'heli' && u.z < 2.6 && fxr() < dt * 16) { const a = fxr() * 6.28, isW = type[sim.cellOf(u.x, u.y)] === T.WATER; drops.emit(u.x + Math.cos(a) * 0.6, gy + 0.08, u.y + Math.sin(a) * 0.6, Math.cos(a) * 2.4, 0.3, Math.sin(a) * 2.4, 0.18, 0.6, 0.6, isW ? 0.85 : 0.72, isW ? 0.93 : 0.62, isW ? 1 : 0.46, 0.5, -0.5, 2); }
  }
  // the air tanker's red curtain
  for (const p of sim.planes) if (p.dropping) for (let k = 0; k < Math.ceil(dt * 260); k++) {
    const x = p.x0 + p.dx * (p.s - fxr() * 0.8) + (fxr() - 0.5) * 0.8, y = p.y0 + p.dy * (p.s - fxr() * 0.8) + (fxr() - 0.5) * 0.8, gy = V.surf(x, y);
    drops.emit(x, gy + 2.9, y, p.dx * 3, -2 - fxr() * 2, p.dy * 3, 0.2 + fxr() * 0.15, 0.7, 0.85, 0.86, 0.26, 0.22, 0.78, -4, 1.2);
  }
  // smouldering burnt ground puffs a little
  if (fxr() < dt * 6) { const i = (fxr() * sim.N) | 0; if (V.smoulder[i] > 0.3) { const x = (i % W) + 0.5, y = ((i / W) | 0) + 0.5; smoke.emit(x, V.surf(x, y) + 0.1, y, dwx * 0.3, 0.4, dwz * 0.3, 0.3, 0.4, 3, 0.55, 0.53, 0.5, 0.25, 0.05, 0.4); } }
  const ground = (x, z) => V.surf(x, z);
  smoke.update(dt, dwx, dwz); glow.update(dt, dwx * 1.5, dwz * 1.5); drops.update(dt, dwx * 0.3, dwz * 0.3, ground);
  // rain
  rain.mesh.visible = w.rain > 0.02; rain.uniforms.uAmount.value = w.rain; rain.uniforms.uTime.value = time; rain.uniforms.uCenter.value.set(cam.x, cam.gy, cam.y); rain.uniforms.uWind.value.set(dwx, dwz);
}
function burstDrop(x, y) {
  const V = view.V, gy = V.surf(x, y);
  for (let k = 0; k < 140; k++) { const a = fxr() * 6.28, r = fxr() * 0.6; drops.emit(x + Math.cos(a) * r, gy + 2.2 + fxr() * 0.8, y + Math.sin(a) * r, Math.cos(a) * (1 + fxr() * 2.5), -1 - fxr() * 3, Math.sin(a) * (1 + fxr() * 2.5), 0.16 + fxr() * 0.12, 0.5, 0.6 + fxr() * 0.4, 0.82, 0.92, 1, 0.85, -7); }
  for (let k = 0; k < 14; k++) { const a = fxr() * 6.28, r = fxr() * 2; smoke.emit(x + Math.cos(a) * r, gy + 0.3, y + Math.sin(a) * r, Math.cos(a) * 0.8, 0.6 + fxr() * 0.6, Math.sin(a) * 0.8, 0.8, 1.1, 2.4, 0.92, 0.94, 0.96, 0.5, 0.1, 0.6); }
}
// warm lights over the biggest clusters of flames
function placeLights() {
  const list = sim.burningList(), used = new Uint8Array(list.length), Q = QUAL[quality];
  for (let k = 0; k < fireLights.length; k++) {
    const L = fireLights[k];
    if (k >= Q.lights || !list.length) { L.userData.i = 0; continue; }
    let best = -1, bh = 0;
    for (let n = 0; n < list.length; n += Math.max(1, (list.length / 200) | 0)) if (!used[n] && sim.heat[list[n]] > bh) { bh = sim.heat[list[n]]; best = n; }
    if (best < 0) { L.userData.i = 0; continue; }
    const bx = sim.cx(list[best]), by = sim.cy(list[best]);
    let sx = 0, sy = 0, c = 0;
    for (let n = 0; n < list.length; n++) { const x = sim.cx(list[n]), y = sim.cy(list[n]); if (Math.abs(x - bx) < 9 && Math.abs(y - by) < 9) { sx += x; sy += y; c++; used[n] = 1; } }
    L.userData.x = sx / c; L.userData.y = sy / c; L.userData.i = Math.min(70, 8 + c * 1.6) * (night ? 1.7 : 1);
  }
}

// ---------------- loop and pausing ----------------
let running = false, last = 0, raf = 0, frames = 0, slowAcc = 0, slowN = 0, verySlow = 0, fpsAcc = 0, fpsN = 0;
function simulate(dt) {
  if (!sim || sim.result) return;
  const sp = state === 'play' ? speed : state === 'title' ? 2 : 0;
  if (!sp) return;
  acc += dt * sp; let n = 0;
  while (acc >= DT && n < 20) { sim.stepOnce(); if (commanderOn) commander.tick(); acc -= DT; n++; }
  if (n >= 20) acc = 0;
}
function render() { renderer.info.reset(); renderer.render(scene, camera); }
function frame(now) {
  raf = 0; if (!running) return;
  if (!view) { running = false; return; }
  const raw = now - (last || now); last = now;
  const dt = Math.min(0.05, raw / 1000);
  time += dt;
  simulate(dt); update(dt); render();
  if (++frames === 2) G.ready();
  // a device far too slow (several frames over 100 ms in a row) steps down at once
  if (!qLock && quality < 2 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 2 && frames > 60) { slowAcc += raw / 1000; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 45) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += raw / 1000; fpsN++;
  raf = requestAnimationFrame(frame);
}
function loop() { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
G.onPause(() => { halt(); audio.suspend(); for (const k in held) held[k] = 0; });
G.onResume(() => { audio.resume(); if (!menuOpen) loop(); });
audio.setBlocked(() => G.paused());

// ---------------- boot ----------------
document.body.classList.toggle('touch', touchUI);
if (coarse) $('#keys').textContent = 'Tap a unit, then tap where it should go · pinch to zoom · drag to look around';
(async () => {
  view = createView(scene, await kitP);
  applyQuality();
  toTitle();
  update(0.016);
  renderer.compile(scene, camera);
  loop();
  if (DEBUG) installDebug();
})();

// ---------------- debug hook ----------------
function installDebug() {
  const snap = () => {
    if (!sim) return { state };
    const c = sim.counts2();
    return {
      state, mission: mission && mission.id, t: sim.t, result: sim.result, reason: sim.reason, stars: sim.stars, money: sim.money, spent: sim.spent, ...c,
      houses: sim.housesTotal, lost: sim.houses.filter((o) => o.kind !== 'barn' && o.state === 'lost').length, residentsHome: sim.houses.reduce((s, o) => s + o.residents, 0), evacuated: sim.evacuated, caught: sim.caught,
      units: sim.units.map((u) => ({ id: u.id, type: u.type, x: +u.x.toFixed(2), y: +u.y.toFixed(2), water: +u.water.toFixed(1), hp: Math.round(u.hp), job: u.job ? u.job.kind : null, mode: u.mode })),
      weather: { ...sim.weather }, goals: sim.goals.map((g) => ({ kind: g.kind, state: g.state, primary: g.primary })), nan: sim.check(),
      fx: { flames: flames.count, flamesMax: flames.max, smoke: smoke.count, smokeMax: smoke.max, glow: glow.count, glowMax: glow.max, drops: drops.count, dropsMax: drops.max, units3d: view.V ? view.V.units.size : 0 }, quality, speed, mode,
    };
  };
  window.__wc = {
    CAMPAIGN, seasonMission, snap,
    get sim() { return sim; }, get state() { return state; }, get quality() { return quality; }, get commander() { return commander; },
    /** Load a mission and start it straight away (skipping the briefing). def: campaign index, id, or a mission object. */
    start(def) { const idx = typeof def === 'number' ? def : CAMPAIGN.findIndex((m) => m.id === def); const m = typeof def === 'object' ? def : CAMPAIGN[idx]; openBrief(m, typeof def === 'object' ? -1 : idx); startMission(); return snap(); },
    brief(k) { if (typeof k !== 'number') k = CAMPAIGN.findIndex((m) => m.id === k); openBrief(CAMPAIGN[k], k); }, startMission, toTitle, openMissions, showOver: () => { if (sim.result) showOver(); },
    /** Advance the simulation `sec` seconds in fixed steps without drawing (the commander plays if on). */
    step(sec) { halt(); const n = Math.round(sec / DT); for (let k = 0; k < n && !sim.result; k++) { sim.stepOnce(); if (commanderOn) commander.tick(); } update(0.016); render(); return snap(); },
    frames(n = 10, dt = 1 / 30) { halt(); for (let k = 0; k < n; k++) { time += dt; simulate(dt); update(dt); render(); } return snap(); },
    set commanderOn(v) { commanderOn = v; }, get commanderOn() { return commanderOn; },
    select(ids) { selected.clear(); ids.forEach((id) => selected.add(id)); onSelection(); }, orderAt, setMode, command, setSpeed,
    cam, render, resume() { loop(); }, halt,
    scene, get view() { return view; },
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; },
    info() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; },
    save, persist, unlockedCount,
    /** Run a mission without drawing: { commander, sec, orders(sim) } -> summary. */
    headless(def, o = {}) {
      const s = createSim(def), c = o.commander ? createCommander(s) : null;
      const end = o.sec ?? 1e9;
      while (!s.result && s.t < end) { s.stepOnce(); if (c) c.tick(); }
      const k = s.counts2();
      return { result: s.result, reason: s.reason, stars: s.stars, t: s.t, hash: s.hash(), nan: s.check(), stats: s.summary(), ...k, residents0: s.residents0, units: s.units.length, peak: s.peakBurning, embersMax: 40 };
    },
    createSim, createCommander,
  };
}
