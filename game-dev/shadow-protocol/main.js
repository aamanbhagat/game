// Shadow Protocol: an original top-down stealth game. Wren, an agent, slips
// through a museum gala, a research lab, a harbour warehouse and a rooftop
// penthouse past guards, cameras and lasers. Made by Shortlist. The people and
// furniture are Kenney models (CC0, models.glb); everything else is made in code.
import * as THREE from 'three';
import { createSim, DT, T } from './sim.js';
import { parseLevel } from './levels.js';
import { MISSIONS } from './missions.js';
import { infiltration } from './gen.js';
import { createBot } from './bot.js';
import { createView } from './view.js';
import { loadKit } from '../shared/kenney.js';
import { createAudio } from './audio.js';
import { createG } from './g.js';
import { clamp, damp } from './util.js';

const SLUG = 'shadow-protocol', G = createG(SLUG), $ = G.$;
const qs = new URLSearchParams(location.search), DEBUG = qs.has('debug');
const coarse = matchMedia('(pointer: coarse)').matches;

// ---------------- renderer ----------------
const canvas = $('#cv');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' }); }
catch { $('#nogl').hidden = false; $('#title').hidden = true; G.ready(); throw new Error('WebGL is not available'); }
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false;
renderer.setClearColor(0x07080d);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x07080d, 20, 60);
const camera = new THREE.PerspectiveCamera(40, 1, 0.3, 200);
const hemi = new THREE.HemisphereLight(0x9fb0d8, 0x2a2018, 0.9);
const key = new THREE.DirectionalLight(0xd8e0ff, 0.65);
key.castShadow = true; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03;
scene.add(hemi, key, key.target);
const KEY_DIR = new THREE.Vector3(-0.35, 1, 0.55).normalize();
const pLights = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xffd9a0, 0, 7, 1.6); scene.add(l); return l; });
let view = null; // made once the models have loaded (or failed to)
const audio = createAudio(G.store), sfx = audio.sfx;

// ---------------- quality ----------------
const QUAL = [{ pr: 2, shadow: 2048, lights: 4 }, { pr: 1.5, shadow: 1024, lights: 3 }, { pr: 1, shadow: 0, lights: 2 }];
let quality = qs.has('q') ? clamp(Number(qs.get('q')) | 0, 0, 2) : coarse ? 1 : 0, qLock = qs.has('q'), pxRatio = 1;
function applyQuality() {
  const Q = QUAL[quality];
  pxRatio = Math.min(devicePixelRatio || 1, Q.pr); renderer.setPixelRatio(pxRatio);
  key.castShadow = Q.shadow > 0;
  if (Q.shadow && key.shadow.mapSize.x !== Q.shadow) { key.shadow.mapSize.set(Q.shadow, Q.shadow); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; } }
  pLights.forEach((l, k) => { l.visible = k < Q.lights; });
  resize();
}
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', () => { resize(); if (!running) render(); });

// ---------------- saves ----------------
const save = { best: G.store.get('best', {}), inf: Object.assign({ seed: 0, level: 1, top: 0 }, G.store.get('inf', {})) };
if (!save.inf.seed) save.inf.seed = 1 + Math.floor(Math.random() * 99999);
const persist = () => { G.store.set('best', save.best); G.store.set('inf', save.inf); };
const unlocked = () => { let n = 1; MISSIONS.forEach((m, k) => { if (save.best[m.id]) n = Math.max(n, k + 2); }); return Math.min(MISSIONS.length, n); };

// ---------------- game state ----------------
let state = 'title', sim = null, def = null, missionIdx = -1, acc = 0, time = 0, endT = 0, menuOpen = false, demoBot = null;
let running = false, lastFrame = 0, raf = 0;
const cam = { x: 10, y: 8, dist: 15, tdist: 15, ax: 0, ay: 0 };
const input = { mx: 0, my: 0, run: false, act: false, takedown: false, throwAt: null, hack: null, face: undefined };
const keysDown = new Set();
let aim = null, touchUI = coarse, pad = { run: false, prev: {} };

function load(d, idx) {
  def = d; missionIdx = idx;
  sim = createSim(parseLevel(d));
  view.build(sim);
  acc = 0; endT = 0; input.run = false; aim = null;
  cam.x = sim.player.x; cam.y = sim.player.y; cam.dist = cam.tdist = coarse ? 13 : 15;
  setupLights();
  logEl.replaceChildren(); logItems.length = 0;
}
function setupLights() {
  const th = def.theme;
  const amb = { museum: [0x8a98c8, 0.5], gala: [0x9a9ac8, 0.6], lab: [0xa8c0e0, 0.5], harbour: [0x5a70b0, 0.42], penthouse: [0x8a80c0, 0.5] }[th] || [0x8a98c8, 0.5];
  hemi.color.set(amb[0]); hemi.intensity = amb[1];
  key.intensity = th === 'harbour' ? 0.35 : 0.6;
  const fogC = th === 'harbour' ? 0x05070c : 0x07080d; scene.fog.color.set(fogC); renderer.setClearColor(fogC);
  for (const l of pLights) l.color.set(th === 'lab' ? 0xdff0ff : th === 'harbour' ? 0xffc080 : 0xffd9a0);
}
function demo() {
  const m = MISSIONS[(Math.floor(Date.now() / 1e7) % 3) === 0 ? 0 : 0];
  load(m, -1); demoBot = createBot(sim, m.solutions[0]);
}
function openBrief(d, idx) {
  state = 'brief'; load(d, idx); showUI();
  $('#briefEye').textContent = d.infiltration ? `Infiltration · level ${d.level}` : `Mission ${idx + 1} of ${MISSIONS.length} · ${d.place} · ${d.area}`;
  $('#briefTitle').textContent = d.name; $('#briefText').textContent = d.brief;
  const gl = $('#briefGoals'); gl.replaceChildren();
  const add = (t, b) => { const li = document.createElement('li'); li.textContent = t; if (b) li.className = 'b'; gl.append(li); };
  add(`Take ${d.goalName || 'the objective'} and reach the exit`);
  for (const o of d.optional || []) add(optText(o, d) + ' (bonus star)', true);
  add('Raise no alarm (bonus star)', true);
  $('#briefTip').textContent = d.tip || 'Tip: watch the cones. Pale means calm, yellow means someone is curious, red means run.';
  $('#briefGo').focus({ preventScroll: true });
  G.say(`${d.name}. ${d.brief}`);
}
function optText(o, d) { return o.kind === 'item' ? `${d.bonusVerb || 'Take'} ${d.bonusName || 'the bonus item'}` : o.kind === 'notakedown' ? 'Take nobody down' : o.kind === 'noalarm' ? 'Leave without a single alarm' : o.kind === 'loopcams' ? 'Loop the cameras' : o.kind === 'nolaser' ? 'Trip no lasers' : o.kind === 'disguise' ? 'Go in disguise' : o.kind; }
function start() {
  if (state !== 'brief') return;
  state = 'play'; demoBot = null; showUI(); buildGoals();
  sim.say(`${def.place}: ${def.name}.`, 'info');
  canvas.focus({ preventScroll: true });
}
function finish() {
  state = 'over';
  const r = sim.rating, won = sim.result === 'done';
  $('#overEye').textContent = def.infiltration ? `Infiltration · level ${def.level} · Debrief` : `Mission ${missionIdx + 1} · Debrief`;
  $('#overTitle').textContent = won ? (r.ghost ? 'Ghost' : r.stars === 3 ? 'Clean job' : 'Job done') : 'Caught';
  $('#overReason').textContent = won ? (r.ghost ? 'In and out, and nobody ever got a proper look at you.' : r.alarms ? 'You got the job done, but they know someone was here.' : 'Done without an alarm.') : 'Security has you. Try another route, or wait for a better moment.';
  const st = $('#overStars'); st.replaceChildren();
  const stars = won ? r.stars : 0;
  for (let k = 0; k < 3; k++) st.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="${k < stars ? '#2fd3c0' : 'rgba(255,255,255,.1)'}" stroke="${k < stars ? '#0c5c53' : 'rgba(255,255,255,.25)'}" stroke-width="1.2"/></svg>`);
  st.setAttribute('role', 'img'); st.setAttribute('aria-label', `${stars} of 3 stars`);
  const rr = r || { time: sim.t, alarms: sim.alarms, takedowns: sim.takedowns, bodies: sim.bodiesFound, ghost: false, opt: [], par: def.par || 120 };
  $('#overBadges').innerHTML = won ? [['Ghost', rr.ghost], ['No alarm', rr.alarms === 0], ['Pacifist', rr.takedowns === 0], ['Under par', rr.time <= rr.par]].map(([n, on]) => `<span class="badge${on ? ' on' : ''}">${n}</span>`).join('') : '';
  $('#overStats').innerHTML = [['Time', fmt(rr.time) + (won ? ` (par ${fmt(rr.par)})` : '')], ['Alarms', rr.alarms], ['Takedowns', rr.takedowns], ['Bodies found', rr.bodies], ['Seen', `${Math.round(sim.maxMeter * 100)}%`], ['Coins left', sim.player.coins]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
  const gl = $('#overGoals'); gl.replaceChildren();
  const add = (t, ok) => { const li = document.createElement('li'); li.className = ok ? 'ok' : 'no'; li.textContent = (ok ? '' : 'Missed: ') + t; gl.append(li); };
  add(`Take ${def.goalName || 'the objective'} and get out`, won);
  (def.optional || []).forEach((o, k) => add(optText(o, def), won && rr.opt[k]));
  add('No alarm', won && rr.alarms === 0);
  if (won) {
    if (def.infiltration) { save.inf.top = Math.max(save.inf.top, def.level); save.inf.level = def.level + 1; }
    else { const b = save.best[def.id] || {}; save.best[def.id] = { stars: Math.max(b.stars || 0, r.stars), ghost: !!(b.ghost || r.ghost), time: Math.min(b.time || 1e9, Math.round(r.time)) }; }
    persist(); sfx.win();
  } else sfx.lose();
  const next = $('#overNext');
  next.hidden = !won || (!def.infiltration && missionIdx >= MISSIONS.length - 1);
  next.textContent = def.infiltration ? 'Next level' : 'Next mission';
  showUI(); (next.hidden ? $('#overRetry') : next).focus({ preventScroll: true });
  G.say(won ? `Mission complete. ${stars} of 3 stars.${r.ghost ? ' Ghost.' : ''}` : 'Caught. Mission failed.');
}
const fmt = (t) => { t = Math.max(0, Math.round(t)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
function toTitle() { state = 'title'; demo(); showUI(); renderTitle(); }
function renderTitle() {
  const done = MISSIONS.filter((m) => save.best[m.id]).length, ghosts = MISSIONS.filter((m) => save.best[m.id]?.ghost).length;
  $('#titleSub').textContent = done ? `${done} of ${MISSIONS.length} missions done, ${ghosts} as a ghost · Infiltration best: level ${save.inf.top || '–'}` : `${MISSIONS.length} missions and endless seeded infiltrations`;
  $('#play').textContent = done && done < MISSIONS.length ? 'Continue' : 'Play';
}
function nextIdx() { for (let k = 0; k < MISSIONS.length; k++) if (!save.best[MISSIONS[k].id]) return k; return 0; }
function openMissions() {
  const grid = $('#mgrid'); grid.replaceChildren(); const n = unlocked();
  MISSIONS.forEach((m, k) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mcard'; b.disabled = k >= n;
    const s = save.best[m.id];
    b.innerHTML = `<small>${k + 1} · ${m.place}</small><b></b><span class="st"></span>${s?.ghost ? '<span class="gh">GHOST</span>' : ''}`;
    b.querySelector('b').textContent = k >= n ? 'Locked' : m.name;
    const st = s ? s.stars : 0; b.querySelector('.st').textContent = '★'.repeat(st) + '☆'.repeat(3 - st); b.querySelector('.st').setAttribute('aria-label', `${st} of 3 stars`);
    b.addEventListener('click', () => { $('#missions').hidden = true; openBrief(m, k); sfx.click(); });
    grid.append(b);
  });
  const inf = document.createElement('button'); inf.type = 'button'; inf.className = 'mcard inf';
  inf.innerHTML = `<small>Endless · seeded</small><b>Infiltration: level ${save.inf.level}</b><span class="muted" style="font-size:.8rem">A new building of guarded rooms every level. Best: level ${save.inf.top || '–'}</span>`;
  inf.addEventListener('click', () => { $('#missions').hidden = true; openInf(); sfx.click(); });
  grid.append(inf);
  $('#missions').hidden = false; $('#title').hidden = true;
  (grid.querySelector('.mcard:not(:disabled)') || $('#missionsClose')).focus({ preventScroll: true });
}
function openInf() { openBrief(infiltration(save.inf.seed, save.inf.level), -1); }

// ---------------- UI ----------------
const hudEl = $('#hud'), logEl = $('#msgs'), promptEl = $('#prompt'), edge = $('#edge'), hackEl = $('#hack');
const logItems = [];
function pushLog(m, life = 6) { const d = document.createElement('div'); d.className = m.kind || 'info'; d.textContent = m.text; logEl.prepend(d); logItems.push({ d, t: life }); while (logEl.children.length > 3) logEl.lastChild.remove(); }
function showUI() {
  $('#title').hidden = state !== 'title'; $('#brief').hidden = state !== 'brief'; $('#over').hidden = state !== 'over';
  hudEl.hidden = state !== 'play' && state !== 'over'; $('#menu').hidden = !menuOpen;
  hackEl.hidden = !(state === 'play' && sim && sim.hack);
  document.body.classList.toggle('touch', touchUI);
  if (state === 'title') renderTitle();
}
function buildGoals() {
  const ul = $('#goalList'); ul.replaceChildren();
  const add = (t, b) => { const li = document.createElement('li'); li.innerHTML = '<i></i><span></span>'; li.querySelector('span').textContent = t; if (b) li.classList.add('bonus'); ul.append(li); return li; };
  goalEls = { main: add(`Take ${def.goalName || 'the objective'}`), exit: add('Reach the exit'), opt: (def.optional || []).map((o) => add(optText(o, def), true)) };
  $('#mPlace').textContent = def.infiltration ? `Infiltration · level ${def.level}` : `${def.place} · ${def.area}`; $('#mName').textContent = def.name;
}
let goalEls = null;
function updateHud() {
  if (!sim || !goalEls) return;
  $('#mTime').textContent = fmt(sim.t);
  const st = $('#status'), sus = sim.guards.some((g) => !g.ko && (g.state === 'suspicious' || g.state === 'investigate' || g.meter > 0.25)) || sim.cameras.some((c) => c.meter > 0.2);
  if (sim.alarm > 0) { st.className = 'alarm'; st.textContent = `Alarm ${Math.ceil(sim.alarm)}s`; }
  else if (sus) { st.className = 'sus'; st.textContent = 'Suspicion'; }
  else { st.className = ''; st.textContent = sim.player.hidden ? 'Hidden' : sim.maxMeter < 0.5 && sim.alarms === 0 ? 'Unseen' : 'Quiet'; }
  const mk = (el, ok) => { el.classList.toggle('ok', ok); el.querySelector('i').textContent = ok ? '✓' : ''; };
  mk(goalEls.main, sim.collected >= sim.needed); mk(goalEls.exit, sim.result === 'done');
  (def.optional || []).forEach((o, k) => { const r = optNow(o); mk(goalEls.opt[k], r); });
  $('#goalsN').textContent = `${sim.collected}/${sim.needed}`;
  const p = sim.player, inv = [];
  for (const c of p.keys) inv.push(`<span><i class="key" style="background:${c === 'red' ? '#ff4a3a' : c === 'blue' ? '#4a8bff' : '#ffd23f'}"></i>${c}</span>`);
  inv.push(`<span>● ${p.coins} coin${p.coins === 1 ? '' : 's'}</span>`);
  if (p.disguise) inv.push(`<span style="color:#2fd3c0">Disguised: ${sim.FACTION[p.disguise]}</span>`);
  if (p.running) inv.push('<span style="color:#ffd23f">Running</span>');
  $('#inv').innerHTML = inv.join('');
  $('#coinN').textContent = `Throw ${p.coins}`; $('#tbThrow').disabled = p.coins <= 0;
  $('#tbRun').classList.toggle('on', input.run); $('#tbRun').setAttribute('aria-pressed', String(input.run));
  const td = sim.takedownTarget(); $('#tbTake').classList.toggle('hot', !!td);
  const q = sim.prompt();
  promptEl.hidden = (!q && !td) || !!sim.hack;
  if (td && (!q || q.passive)) { $('#promptKey').textContent = touchUI ? 'Takedown' : 'Space'; $('#promptText').textContent = 'Take the guard down'; promptEl.className = 'glass'; }
  else if (q) { $('#promptKey').textContent = touchUI ? 'Use' : 'E'; $('#promptText').textContent = q.text; promptEl.className = 'glass' + (q.passive ? ' passive' : ''); }
  $('#tbAct').classList.toggle('hot', !!q && !q.passive);
  // edge glow
  edge.style.opacity = sim.alarm > 0 ? String(0.55 + 0.25 * Math.sin(time * 8)) : sus ? '0.35' : '0';
  edge.style.setProperty('--c', sim.alarm > 0 ? '#ff3a2a' : '#ffd23f');
}
function optNow(o) {
  if (o.kind === 'item') return sim.items.some((it) => it.kind === 'optional' && it.taken);
  if (o.kind === 'notakedown') return sim.takedowns === 0;
  if (o.kind === 'noalarm') return sim.alarms === 0;
  if (o.kind === 'loopcams') return sim.terminals.some((t) => t.used && t.effect.kind === 'cams');
  if (o.kind === 'disguise') return !!sim.player.disguise;
  if (o.kind === 'nolaser') return sim.lasersTripped === 0;
  return false;
}
// hacking panel
let hackShown = null;
function renderHack() {
  const h = sim && sim.hack;
  hackEl.hidden = !(state === 'play' && h);
  if (!h) { hackShown = null; return; }
  const board = $('#hackBoard');
  if (hackShown !== h) {
    hackShown = h;
    for (const n of board.querySelectorAll('.node')) n.remove();
    h.nodes.forEach((n, k) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'node'; b.textContent = String(k + 1); b.style.left = `${n.x * 100}%`; b.style.top = `${n.y * 100}%`;
      b.setAttribute('aria-label', `Node ${k + 1}`);
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); input.hack = k; });
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.hack = k; } });
      board.append(b);
    });
    board.querySelector('.node').focus({ preventScroll: true });
  }
  board.querySelectorAll('.node').forEach((b, k) => { b.classList.toggle('done', k < h.next); b.classList.toggle('next', k === h.next); });
  const lines = []; for (let k = 1; k < h.next; k++) { const a = h.nodes[k - 1], b = h.nodes[k]; lines.push(`<line x1="${a.x * 100}" y1="${a.y * 75}" x2="${b.x * 100}" y2="${b.y * 75}" stroke="#2fd3c0" stroke-width="1.2" stroke-linecap="round"/>`); }
  $('#hackLines').innerHTML = lines.join('');
}

$('#play').addEventListener('click', () => { const k = nextIdx(); openBrief(MISSIONS[k], k); sfx.click(); });
$('#missionsBtn').addEventListener('click', () => { openMissions(); sfx.click(); });
$('#infBtn').addEventListener('click', () => { openInf(); sfx.click(); });
$('#missionsClose').addEventListener('click', () => { $('#missions').hidden = true; if (state === 'title') $('#title').hidden = false; else toTitle(); });
$('#briefGo').addEventListener('click', () => { start(); sfx.click(); });
$('#briefBack').addEventListener('click', () => { toTitle(); $('#play').focus({ preventScroll: true }); });
$('#overRetry').addEventListener('click', () => openBrief(def, missionIdx));
$('#overNext').addEventListener('click', () => { if (def.infiltration) openInf(); else openBrief(MISSIONS[missionIdx + 1], missionIdx + 1); });
$('#overMenu').addEventListener('click', () => { toTitle(); openMissions(); });
$('#menuBtn').addEventListener('click', () => openMenu());
$('#resume').addEventListener('click', () => closeMenu());
$('#restart').addEventListener('click', () => { closeMenu(); openBrief(def, missionIdx); });
$('#quit').addEventListener('click', () => { closeMenu(); toTitle(); openMissions(); });
$('#hackCancel').addEventListener('click', () => { input.act = true; });
for (const id of ['#helpBtn', '#helpBtn2']) $(id).addEventListener('click', () => G.openHelp());
$('#goalsToggle').addEventListener('click', () => { const c = $('#goals').classList.toggle('closed'); $('#goalsToggle').setAttribute('aria-expanded', String(!c)); });
if (innerHeight < 460) { $('#goals').classList.add('closed'); $('#goalsToggle').setAttribute('aria-expanded', 'false'); }
const muteBtns = document.querySelectorAll('[data-mute]');
function renderMute() { for (const b of muteBtns) { b.setAttribute('aria-pressed', String(audio.muted)); b.setAttribute('aria-label', 'Mute sound'); } }
for (const b of muteBtns) b.addEventListener('click', () => { audio.setMuted(!audio.muted); renderMute(); });
renderMute();
function openMenu() { if (state !== 'play' || menuOpen) return; menuOpen = true; showUI(); $('#resume').focus({ preventScroll: true }); halt(); render(); audio.quiet(); }
function closeMenu() { if (!menuOpen) return; menuOpen = false; showUI(); canvas.focus({ preventScroll: true }); if (!G.paused()) loop(); }

// ---------------- input ----------------
const MOVE = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
G.onKey((e) => {
  if (!$('#missions').hidden && e.key === 'Escape') { $('#missions').hidden = true; if (state === 'title') $('#title').hidden = false; return; }
  if (menuOpen) { if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { e.preventDefault(); closeMenu(); } return; }
  if (state === 'brief' && e.key === 'Escape') { toTitle(); return; }
  if (state !== 'play') return;
  if (MOVE[e.code]) { keysDown.add(e.code); e.preventDefault(); return; }
  if (sim.hack && /^Digit[1-9]$/.test(e.code)) { input.hack = Number(e.code.slice(5)) - 1; e.preventDefault(); return; }
  if (e.repeat) return;
  if (e.key === 'Shift') { input.run = !input.run; return; }
  if (e.code === 'KeyE' || e.key === 'Enter') { input.act = true; e.preventDefault(); return; }
  if (e.code === 'Space') { input.takedown = true; e.preventDefault(); return; }
  if (e.code === 'KeyQ') { throwAhead(); return; }
  if (e.key === 'Escape' || e.code === 'KeyP') { if (sim.hack) input.act = true; else openMenu(); }
});
addEventListener('keyup', (e) => { keysDown.delete(e.code); });
addEventListener('blur', () => keysDown.clear());
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), V3 = new THREE.Vector3();
function groundAt(sx, sy) { ndc.set((sx / innerWidth) * 2 - 1, -(sy / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, V3) ? { x: V3.x, y: V3.z } : null; }
function throwAhead() {
  const p = sim.player;
  if (aim && !touchUI) input.throwAt = [aim.x, aim.y];
  else input.throwAt = [p.x + Math.cos(p.hd) * 5, p.y + Math.sin(p.hd) * 5];
}
canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && state === 'play') { aim = groundAt(e.clientX, e.clientY); if (touchUI) { touchUI = false; showUI(); } } });
canvas.addEventListener('pointerdown', (e) => { if (state !== 'play') return; canvas.focus({ preventScroll: true }); if (e.pointerType === 'mouse') { aim = groundAt(e.clientX, e.clientY); if (e.button === 0 && e.shiftKey) throwAhead(); } else if (!touchUI) { touchUI = true; showUI(); } });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('wheel', (e) => { if (state !== 'play') return; e.preventDefault(); cam.tdist = clamp(cam.tdist * Math.exp(clamp(e.deltaY, -100, 100) * 0.002), 9, 24); }, { passive: false });
// touch stick and buttons
const stickEl = $('#stick'), knob = $('#knob'), stick = { id: -1, x: 0, y: 0, cx: 0, cy: 0 };
stickEl.addEventListener('pointerdown', (e) => { e.preventDefault(); touchUI = true; stick.id = e.pointerId; const r = stickEl.getBoundingClientRect(); stick.cx = r.left + r.width / 2; stick.cy = r.top + r.height / 2; stickEl.setPointerCapture(e.pointerId); moveStick(e); });
stickEl.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) moveStick(e); });
const endStick = (e) => { if (e.pointerId !== stick.id) return; stick.id = -1; stick.x = stick.y = 0; knob.style.transform = ''; };
stickEl.addEventListener('pointerup', endStick); stickEl.addEventListener('pointercancel', endStick);
function moveStick(e) { const R = stickEl.clientWidth / 2 - 10, dx = e.clientX - stick.cx, dy = e.clientY - stick.cy, d = Math.hypot(dx, dy), k = d > R ? R / d : 1; stick.x = (dx * k) / R; stick.y = (dy * k) / R; knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; }
const tap = (el, fn) => el.addEventListener('pointerdown', (e) => { e.preventDefault(); touchUI = true; fn(); });
tap($('#tbAct'), () => { input.act = true; }); tap($('#tbTake'), () => { input.takedown = true; }); tap($('#tbThrow'), () => throwAhead()); tap($('#tbRun'), () => { input.run = !input.run; });
for (const b of ['#tbAct', '#tbTake', '#tbThrow', '#tbRun']) $(b).addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $(b).dispatchEvent(new PointerEvent('pointerdown')); } });
function pollPad() {
  const gp = navigator.getGamepads ? [...navigator.getGamepads()].find(Boolean) : null; if (!gp) return null;
  const btn = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed), edgeB = (i) => { const b = btn(i), was = pad.prev[i]; pad.prev[i] = b; return b && !was; };
  if (edgeB(0)) input.act = true; if (edgeB(2)) input.takedown = true; if (edgeB(3)) throwAhead(); if (edgeB(5)) input.run = !input.run; if (edgeB(9)) openMenu();
  const x = gp.axes[0] || 0, y = gp.axes[1] || 0; return Math.hypot(x, y) > 0.2 ? [x, y] : null;
}

// ---------------- per-frame ----------------
const lightPos = [];
function gather() {
  let mx = 0, my = 0;
  for (const c of keysDown) { const v = MOVE[c]; if (v) { mx += v[0]; my += v[1]; } }
  if (stick.id >= 0) { mx = stick.x; my = stick.y; }
  const g = pollPad(); if (g) { mx = g[0]; my = g[1]; }
  input.mx = mx; input.my = my;
  if (!touchUI && aim && Math.hypot(mx, my) < 0.1) input.face = Math.atan2(aim.y - sim.player.y, aim.x - sim.player.x); else input.face = undefined;
}
function simulate(dt) {
  if (!sim) return;
  if (state === 'title' && demoBot) {
    acc += dt; let n = 0;
    while (acc >= DT && n < 6) { sim.stepOnce(demoBot.input()); acc -= DT; n++; }
    if (sim.result || sim.t > 120) demo();
    return;
  }
  if (state !== 'play' || sim.result) return;
  acc += dt; let n = 0;
  while (acc >= DT && n < 8) {
    gather();
    const inp = { ...input }; input.act = false; input.takedown = false; input.throwAt = null; input.hack = null;
    sim.stepOnce(inp); acc -= DT; n++;
  }
  if (n >= 8) acc = 0;
}
let hudT = 0;
function update(dt) {
  if (!sim) return;
  // events: sound and messages
  const evs = sim.events.splice(0);
  for (const ev of evs) {
    if (state !== 'play' && state !== 'over') continue;
    if (ev.type === 'msg') pushLog(ev, ev.kind === 'alert' ? 7 : 5);
    else if (ev.type === 'suspicious') sfx.suspicious();
    else if (ev.type === 'spotted') { sfx.spotted(); G.say('Spotted!'); }
    else if (ev.type === 'alarm') { sfx.alarm(); G.say('Alarm!'); }
    else if (ev.type === 'door') sfx.door();
    else if (ev.type === 'throw') sfx.throw();
    else if (ev.type === 'noise' && ev.kind === 'coin') sfx.coin();
    else if (ev.type === 'noise' && ev.kind === 'steps') sfx.step(true);
    else if (ev.type === 'takedown') sfx.takedown();
    else if (ev.type === 'hackNode') sfx.hackNode(ev.k);
    else if (ev.type === 'hackMiss') sfx.hackMiss();
    else if (ev.type === 'hackEnd' && ev.ok) sfx.hackDone();
    else if (ev.type === 'take') sfx.pickup();
    else if (ev.type === 'hide' || ev.type === 'stash') sfx.hide();
  }
  if (state === 'play' && sim.player.moving && !sim.player.running) sfx.step(false);
  if (state === 'play' && sim.result && !$('#over').hidden === false) { endT += dt; if (endT > (sim.result === 'caught' ? 1.6 : 1.0)) finish(); }
  // camera follows, leaning toward where you aim
  const p = sim.player;
  let lx = 0, ly = 0;
  if (state === 'play' && aim && !touchUI) { lx = clamp((aim.x - p.x) * 0.25, -2.5, 2.5); ly = clamp((aim.y - p.y) * 0.25, -2, 2); }
  else { lx = Math.cos(p.hd) * (p.moving ? 1.2 : 0); ly = Math.sin(p.hd) * (p.moving ? 1.2 : 0); }
  cam.ax = damp(cam.ax, lx, 3, dt); cam.ay = damp(cam.ay, ly, 3, dt);
  const tx = clamp(p.x + cam.ax, 2, sim.W - 2), ty = clamp(p.y + cam.ay, 2, sim.H - 2);
  cam.x = damp(cam.x, tx, 6, dt); cam.y = damp(cam.y, ty, 6, dt); cam.dist = damp(cam.dist, cam.tdist, 6, dt);
  const portrait = camera.aspect < 0.85, dist = cam.dist * (portrait ? 1.6 : 1) * (state === 'title' ? 1.05 : 1), pitch = state === 'title' ? 0.9 : 1.12;
  camera.position.set(cam.x, Math.sin(pitch) * dist, cam.y + Math.cos(pitch) * dist);
  camera.lookAt(cam.x, 0, cam.y - (portrait ? 0 : 0.5));
  camera.updateMatrixWorld();
  key.target.position.set(cam.x, 0, cam.y); key.position.copy(key.target.position).addScaledVector(KEY_DIR, 30);
  const sc = key.shadow.camera, half = dist * 0.8; if (Math.abs(sc.right - half) > 0.5) { sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 70; sc.updateProjectionMatrix(); }
  scene.fog.near = dist * 1.2; scene.fog.far = dist * 3.2;
  // the nearest lamps light the people near them
  const near = view.lampsNear(cam.x, cam.y, pLights.length);
  pLights.forEach((l, k) => { const n = near[k]; if (!n) { l.intensity = 0; return; } l.position.set(n[0], 1.8, n[1]); l.intensity = 4.5; });
  view.update(dt, time, camera, { events: evs });
  for (let k = logItems.length - 1; k >= 0; k--) { const it = logItems[k]; it.t -= dt; if (it.t < 0.6) it.d.classList.add('fade'); if (it.t <= 0) { it.d.remove(); logItems.splice(k, 1); } }
  if (state === 'play') { if ((hudT -= dt) <= 0) { hudT = 0.1; updateHud(); } renderHack(); }
  const tension = sim.alarm > 0 ? 1 : Math.max(0, ...sim.guards.map((g) => (g.ko ? 0 : g.meter)), ...sim.cameras.map((c) => c.meter));
  audio.mood(state === 'play' ? tension : 0, state === 'play' && sim.alarm > 0);
  void lightPos;
}
function render() { renderer.info.reset(); renderer.render(scene, camera); }
let frames = 0, slowAcc = 0, slowN = 0, verySlow = 0, fpsAcc = 0, fpsN = 0;
function frame(now) {
  raf = 0; if (!running) return;
  const raw = now - (lastFrame || now); lastFrame = now;
  const dt = Math.min(0.05, raw / 1000); time += dt;
  simulate(dt); update(dt); render();
  if (++frames === 2) G.ready();
  if (!qLock && quality < 2 && frames > 3) { verySlow = raw > 100 ? verySlow + 1 : 0; if (verySlow >= 3) { quality++; applyQuality(); verySlow = 0; slowAcc = 0; slowN = 0; } }
  if (!qLock && quality < 2 && frames > 60) { slowAcc += raw / 1000; slowN++; if (slowN >= 120) { if (slowAcc / slowN > 1 / 45) { quality++; applyQuality(); } slowAcc = 0; slowN = 0; } }
  fpsAcc += raw / 1000; fpsN++;
  raf = requestAnimationFrame(frame);
}
function loop() { if (!running) { running = true; lastFrame = 0; raf = requestAnimationFrame(frame); } }
function halt() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
G.onPause(() => { halt(); audio.suspend(); keysDown.clear(); });
G.onResume(() => { audio.resume(); if (!menuOpen) loop(); });
audio.setBlocked(() => G.paused());

// ---------------- boot ----------------
if (coarse) { $('#keys').textContent = 'Stick to move · Use, Takedown, Throw and Run buttons on the right'; }
applyQuality();
render();
// Load the Kenney models, then start. If they fail or take too long, the code-made models stand in.
const KIT_WAIT = 10000;
Promise.race([loadKit('models.glb'), new Promise((res) => setTimeout(() => res(null), KIT_WAIT))])
  .catch((e) => { console.warn('Shadow Protocol: models.glb did not load; using the built-in models.', e); return null; })
  .then((kit) => {
    view = createView(scene, renderer, kit);
    toTitle();
    update(0.016);
    renderer.compile(scene, camera);
    loop();
    if (DEBUG) debugHook(!!kit);
  });

// ---------------- debug hook ----------------
function debugHook(kitLoaded) {
  const snap = () => ({
    state, mission: def && def.id, t: sim ? +sim.t.toFixed(2) : 0, result: sim && sim.result, alarms: sim && sim.alarms, alarm: sim && sim.alarm, maxMeter: sim && +sim.maxMeter.toFixed(3), takedowns: sim && sim.takedowns,
    player: sim && { x: +sim.player.x.toFixed(2), y: +sim.player.y.toFixed(2), hidden: sim.player.hidden, disguise: sim.player.disguise, keys: [...sim.player.keys], coins: sim.player.coins },
    guards: sim && sim.guards.map((g) => ({ x: +g.x.toFixed(2), y: +g.y.toFixed(2), state: g.state, meter: +g.meter.toFixed(2), ko: g.ko })), rating: sim && sim.rating, nan: sim && sim.check(), hash: sim && sim.hash(),
    quality, info: renderer.info.render.calls, guardsView: view.V ? view.V.guards.length : 0,
  });
  window.__sp = {
    MISSIONS, infiltration, parseLevel, createSim, createBot, snap, save, persist, unlocked,
    get sim() { return sim; }, get state() { return state; },
    start(m) { const k = typeof m === 'number' ? m : MISSIONS.findIndex((q) => q.id === m); const d = typeof m === 'object' ? m : MISSIONS[k]; openBrief(d, typeof m === 'object' ? -1 : k); start(); return snap(); },
    brief(k) { if (typeof k !== 'number') k = MISSIONS.findIndex((q) => q.id === k); openBrief(MISSIONS[k], k); }, start2: start, toTitle, openMissions, finish,
    /** Step the live mission `sec` seconds with a bot script (or none), without drawing. */
    step(sec, script, opts) { halt(); const bot = script ? createBot(sim, script, opts) : null; const n = Math.round(sec / DT); for (let k = 0; k < n && !sim.result; k++) sim.stepOnce(bot ? bot.input() : {}); update(0.016); render(); return snap(); },
    /** Run a mission definition headless with a bot script. */
    headless(d, script, opts = {}) { const s = createSim(parseLevel(d)), b = createBot(s, script, opts); const lim = opts.limit ?? 420; while (!s.result && s.t < lim) s.stepOnce(b.input()); return { result: s.result, t: +s.t.toFixed(1), alarms: s.alarms, maxMeter: +s.maxMeter.toFixed(3), takedowns: s.takedowns, rating: s.rating, nan: s.check(), hash: s.hash(), step: b.step, log: b.log.slice(-6) }; },
    frames(n = 10, dt = 1 / 30) { halt(); for (let k = 0; k < n; k++) { time += dt; simulate(dt); update(dt); render(); } return snap(); },
    input, render, resume() { loop(); }, halt, cam, kitLoaded,
    fps() { const f = fpsN ? fpsN / fpsAcc : 0; fpsAcc = 0; fpsN = 0; return f; },
    info() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures }; },
  };
}
