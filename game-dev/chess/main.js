// Chess for Shortlist: play a friend on one device, or the computer at five
// levels. Easy to Impossible use Stockfish (GPL-3.0) in a Web Worker.
import { Chess } from 'chess.js';
import { pieceSVG, NAMES, VALUE } from './pieces.js';
import { Engine, LEVELS } from './engine.js';

const SLUG = 'chess', SL = window.SL, $ = (s) => document.querySelector(s);
const DEBUG = /[?&]debug\b/.test(location.search);
const store = {
  get(k, d) { try { const v = localStorage.getItem(SLUG + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(SLUG + ':' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(SLUG + ':' + k); } catch { /* ignore */ } },
};
const live = $('#live'); let liveT = 0;
const say = (m) => { clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = m; }, 60); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// Moving focus is only allowed after the player has done something (the frame blocks it before).
let touched = false;
addEventListener('pointerdown', () => { touched = true; }, true);
addEventListener('keydown', () => { touched = true; }, true);
const focus = (el) => { if (touched && el) el.focus({ preventScroll: true }); };

// ---------------- Sound ----------------
let ac = null, muted = !!store.get('muted', false);
function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try { ac = new AC(); } catch { ac = null; }
  loadSfx();
}
addEventListener('pointerdown', unlock, true);
addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
function knock(f, d, vol, when = 0, type = 'triangle') {
  if (!ac || muted) return;
  try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.5, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02); } catch { /* ignore */ }
}
// Recorded move and capture sounds from Kenney's Casino Audio (CC0, sfx/): a chip laid down, and two
// chips knocking together. Fetched only after the first input; until they have loaded, or where they
// cannot be (a file:// page, no Ogg support), the old synthesised knocks play instead.
const SFX = {};
let sfxAsked = false;
function loadSfx() {
  if (sfxAsked || !ac || !window.fetch || location.protocol === 'file:') return;
  sfxAsked = true;
  for (const n of ['chip-lay-2', 'chips-collide-3']) {
    fetch('sfx/' + n + '.ogg').then((r) => { if (!r.ok) throw new Error('sfx ' + r.status); return r.arrayBuffer(); })
      .then((b) => new Promise((res, rej) => ac.decodeAudioData(b, res, rej))).then((buf) => { SFX[n] = buf; }).catch(() => { /* keep the knock */ });
  }
}
function sample(n, vol) {
  if (!ac || muted) return true;
  const b = SFX[n];
  if (!b) return false;
  try { const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = b; g.gain.value = vol; src.connect(g); g.connect(ac.destination); src.start(); } catch { /* ignore */ }
  return true;
}
const sfx = {
  move() { if (!sample('chip-lay-2', 0.6)) { knock(520, 0.08, 0.16); knock(260, 0.06, 0.08, 0.005, 'sine'); } },
  capture() { if (!sample('chips-collide-3', 0.7)) { knock(380, 0.12, 0.2); knock(190, 0.1, 0.12, 0.01, 'square'); } },
  check() { knock(880, 0.12, 0.1, 0, 'sine'); knock(1175, 0.16, 0.1, 0.09, 'sine'); },
  end(win) { (win ? [523, 659, 784, 1046] : [392, 349, 311, 262]).forEach((f, i) => knock(f, 0.3, 0.1, i * 0.12, 'sine')); },
};
const muteBtn = $('#muteBtn');
function renderMute() { muteBtn.setAttribute('aria-pressed', String(muted)); muteBtn.setAttribute('aria-label', 'Mute sound'); muteBtn.title = muted ? 'Sound off' : 'Sound on'; }
muteBtn.addEventListener('click', () => { muted = !muted; store.set('muted', muted); renderMute(); });
renderMute();

// ---------------- State ----------------
const engine = new Engine('engine/stockfish-19-lite-single.js');
let game = new Chess();
let cfg = store.get('cfg', { opp: 'cpu', level: 'medium', color: 'w' });
let you = 'w', flipped = false, over = null, thinking = false, token = 0, hintSq = null, cursor = 'e2';
let selected = null, legalFrom = [];
const stats = store.get('stats', {});

// ---------------- Board ----------------
const boardEl = $('#board');
const FILES = 'abcdefgh';
const squares = {};
for (let i = 0; i < 64; i++) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'sq'; b.tabIndex = -1;
  boardEl.append(b);
}
function orient() {
  const cells = boardEl.children;
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const file = flipped ? 7 - f : f, rank = flipped ? r : 7 - r;
    const sq = FILES[file] + (rank + 1), el = cells[r * 8 + f];
    el.dataset.sq = sq; el.className = 'sq ' + ((file + rank) % 2 ? 'lt' : 'dk');
    squares[sq] = el;
    let coord = '';
    if (r === 7) coord += `<span class="cf">${FILES[file]}</span>`;
    if (f === 0) coord += `<span class="cr">${rank + 1}</span>`;
    el.dataset.coord = coord;
  }
}
function render() {
  const board = game.board();
  const last = game.history({ verbose: true }).slice(-1)[0];
  const checkSq = game.inCheck() ? findKing(game.turn()) : null;
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const sq = FILES[f] + (8 - r), el = squares[sq], p = board[r][f];
    const html = el.dataset.coord + (p ? `<span class="pc" data-p="${p.color}${p.type}">${pieceSVG(p.color, p.type)}</span>` : '');
    if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
    el.classList.toggle('last', !!last && (last.from === sq || last.to === sq));
    el.classList.toggle('sel', selected === sq);
    el.classList.toggle('check', checkSq === sq);
    el.classList.toggle('hint', hintSq !== null && hintSq.includes(sq));
    const tgt = legalFrom.find((m) => m.to === sq);
    el.classList.toggle('dot', !!tgt && !p);
    el.classList.toggle('ring', !!tgt && !!p);
    el.setAttribute('aria-label', `${sq}${p ? `, ${p.color === 'w' ? 'white' : 'black'} ${NAMES[p.type]}` : ''}${tgt ? ', legal move' : ''}${selected === sq ? ', selected' : ''}`);
    el.tabIndex = sq === cursor ? 0 : -1;
  }
  renderSide();
}
function findKing(c) { for (const row of game.board()) for (const p of row) if (p && p.type === 'k' && p.color === c) return p.square; return null; }

// Slide a piece from one square to another (FLIP), then render the new position.
function animate(from, to, then) {
  const a = squares[from]?.querySelector('.pc');
  if (!a || reduced.matches) { then(); return; }
  const r0 = squares[from].getBoundingClientRect(), r1 = squares[to].getBoundingClientRect();
  then();
  const b = squares[to].querySelector('.pc');
  if (!b) return;
  b.style.transition = 'none';
  b.style.transform = `translate(${r0.left - r1.left}px, ${r0.top - r1.top}px)`;
  b.getBoundingClientRect();
  b.style.transition = 'transform 160ms cubic-bezier(.2,.8,.3,1)';
  b.style.transform = '';
}

// ---------------- Side panel ----------------
function material() {
  const caps = { w: [], b: [] }; // pieces captured BY each side
  for (const m of game.history({ verbose: true })) if (m.captured) caps[m.color].push(m.captured);
  const order = 'qrbnp';
  for (const c of 'wb') caps[c].sort((x, y) => order.indexOf(x) - order.indexOf(y));
  const score = (c) => caps[c].reduce((s, t) => s + VALUE[t], 0);
  return { caps, diff: score('w') - score('b') };
}
function nameOf(c) {
  if (cfg.opp === 'friend') return c === 'w' ? 'White' : 'Black';
  return c === you ? 'You' : `Stockfish · ${LEVELS[cfg.level].label}`;
}
function renderSide() {
  const { caps, diff } = material();
  const top = flipped ? 'w' : 'b', bottom = flipped ? 'b' : 'w';
  for (const [el, c] of [[$('#pTop'), top], [$('#pBottom'), bottom]]) {
    el.querySelector('.nm').textContent = cfg.opp === 'cpu' && cfg.level === 'beginner' && c !== you ? 'Computer · Beginner' : nameOf(c);
    el.querySelector('.caps').innerHTML = caps[c].map((t) => `<span class="cap">${pieceSVG(c === 'w' ? 'b' : 'w', t)}</span>`).join('') + ((c === 'w' ? diff : -diff) > 0 ? `<span class="adv">+${c === 'w' ? diff : -diff}</span>` : '');
    el.classList.toggle('turn', !over && game.turn() === c);
  }
  // move list
  const h = game.history();
  const ol = $('#moves');
  let html = '';
  for (let i = 0; i < h.length; i += 2) html += `<li><span class="mn">${i / 2 + 1}.</span><span>${h[i]}</span><span>${h[i + 1] ?? ''}</span></li>`;
  if (ol.dataset.html !== html) { ol.innerHTML = html; ol.dataset.html = html; ol.scrollTop = ol.scrollHeight; }
  // status
  let s;
  if (over) s = over.text;
  else if (thinking) s = 'Stockfish is thinking…';
  else if (cfg.opp === 'friend') s = `${game.turn() === 'w' ? 'White' : 'Black'} to move${game.inCheck() ? ' · check' : ''}`;
  else s = game.turn() === you ? `Your move${game.inCheck() ? ' · you are in check' : ''}` : 'Computer to move';
  $('#status').textContent = s;
  $('#status').classList.toggle('think', thinking);
  const imp = cfg.opp === 'cpu' && cfg.level === 'impossible';
  $('#undoBtn').disabled = imp || game.history().length === 0 || thinking;
  $('#undoBtn').title = imp ? 'No takebacks on Impossible' : 'Take back a move';
  $('#hintBtn').hidden = cfg.opp !== 'cpu' || imp;
  $('#hintBtn').disabled = thinking || !!over || game.turn() !== you;
  $('#resignBtn').textContent = over ? 'New game' : cfg.opp === 'cpu' ? 'Resign' : 'New game';
  $('#modeTag').textContent = cfg.opp === 'friend' ? 'Two players' : LEVELS[cfg.level].label;
  $('#modeTag').dataset.level = cfg.opp === 'friend' ? 'friend' : cfg.level;
}

// ---------------- Moves ----------------
function canMove() { return !over && !thinking && (cfg.opp === 'friend' || game.turn() === you); }
function select(sq) {
  const p = game.get(sq);
  if (p && p.color === game.turn() && canMove()) { selected = sq; legalFrom = game.moves({ square: sq, verbose: true }); }
  else { selected = null; legalFrom = []; }
  render();
}
function tryMove(from, to) {
  const opts = game.moves({ square: from, verbose: true }).filter((m) => m.to === to);
  if (!opts.length) return false;
  if (opts.length > 1 || opts[0].promotion) { askPromotion(from, to); return true; }
  play({ from, to });
  return true;
}
function play(mv, fromEngine) {
  let res;
  try { res = game.move(mv); } catch { return; }
  if (!res) return;
  selected = null; legalFrom = []; hintSq = null; cursor = res.to;
  animate(res.from, res.to, () => render());
  if (game.inCheck()) sfx.check(); else if (res.captured) sfx.capture(); else sfx.move();
  say(`${res.color === 'w' ? 'White' : 'Black'} ${NAMES[res.piece]} ${res.from} to ${res.to}${res.captured ? `, takes ${NAMES[res.captured]}` : ''}${game.inCheck() ? ', check' : ''}`);
  save();
  if (checkEnd()) return;
  if (cfg.opp === 'cpu' && game.turn() !== you && !fromEngine) computerMove();
  if (cfg.opp === 'cpu' && fromEngine) render();
}
function checkEnd() {
  if (!game.isGameOver()) return false;
  let text, result;
  if (game.isCheckmate()) { const winner = game.turn() === 'w' ? 'b' : 'w'; result = cfg.opp === 'cpu' ? (winner === you ? 'win' : 'loss') : winner; text = cfg.opp === 'cpu' ? (winner === you ? 'Checkmate. You win!' : 'Checkmate. Stockfish wins.') : `Checkmate. ${winner === 'w' ? 'White' : 'Black'} wins.`; }
  else { result = 'draw'; text = game.isStalemate() ? 'Stalemate. It is a draw.' : game.isThreefoldRepetition() ? 'Draw by repetition.' : game.isInsufficientMaterial() ? 'Draw: not enough pieces to mate.' : 'Draw by the fifty-move rule.'; }
  finish(result, text);
  return true;
}
function finish(result, text) {
  over = { result, text };
  if (cfg.opp === 'cpu') { const s = stats[cfg.level] ?? { w: 0, l: 0, d: 0 }; s[result === 'win' ? 'w' : result === 'loss' ? 'l' : 'd']++; stats[cfg.level] = s; store.set('stats', stats); }
  store.del('game');
  sfx.end(result === 'win' || (cfg.opp === 'friend' && result !== 'draw'));
  render();
  setTimeout(() => showOver(text, result), reduced.matches ? 0 : 450);
  say(text);
}
function showOver(text, result) {
  $('#overT').textContent = result === 'win' ? 'You win!' : result === 'loss' ? 'Stockfish wins' : result === 'draw' ? 'Draw' : 'Checkmate';
  $('#overP').textContent = text;
  const s = cfg.opp === 'cpu' ? stats[cfg.level] : null;
  $('#overS').textContent = s ? `${LEVELS[cfg.level].label}: ${s.w} won · ${s.l} lost · ${s.d} drawn` : '';
  $('#over').hidden = false; focus($('#overNew'));
}

// ---------------- Computer ----------------
function beginnerMove() {
  const moves = game.moves({ verbose: true });
  const caps = moves.filter((m) => m.captured).sort((a, b) => VALUE[b.captured] - VALUE[a.captured]);
  if (caps.length && Math.random() < 0.6) return caps[0];
  const safe = moves.filter((m) => { const g = new Chess(game.fen()); g.move(m); return !g.moves({ verbose: true }).some((r) => r.to === m.to && VALUE[m.piece] > 1); });
  const pool = safe.length && Math.random() < 0.5 ? safe : moves;
  return pool[Math.floor(Math.random() * pool.length)];
}
async function computerMove() {
  const my = ++token;
  thinking = true; render();
  const started = performance.now();
  let mv = null;
  try {
    if (cfg.level === 'beginner') mv = beginnerMove();
    else mv = await engine.bestMove(game.fen(), cfg.level);
  } catch (e) {
    $('#engineErr').hidden = false; mv = beginnerMove();
  }
  const wait = Math.max(0, (DEBUG ? 0 : 350) - (performance.now() - started));
  await new Promise((r) => setTimeout(r, wait));
  if (my !== token || over) return;
  thinking = false;
  if (mv) play({ from: mv.from, to: mv.to, promotion: mv.promotion }, true);
  render();
}
async function hint() {
  if (thinking || over || cfg.level === 'impossible') return;
  const my = ++token; thinking = true; render();
  try { const mv = await engine.bestMove(game.fen(), 'impossible', 700); if (my !== token) return; hintSq = [mv.from, mv.to]; say(`Hint: ${mv.from} to ${mv.to}`); }
  catch { $('#engineErr').hidden = false; }
  thinking = false; render();
}

// ---------------- Promotion ----------------
const promo = $('#promo');
function askPromotion(from, to) {
  const c = game.turn();
  promo.innerHTML = 'qrbn'.split('').map((t) => `<button type="button" data-t="${t}" aria-label="Promote to ${NAMES[t]}">${pieceSVG(c, t)}</button>`).join('');
  const r = squares[to].getBoundingClientRect(), br = boardEl.getBoundingClientRect();
  promo.style.left = `${r.left - br.left}px`; promo.style.width = `${r.width}px`;
  const down = r.top - br.top < br.height / 2;
  promo.style.top = down ? `${r.top - br.top}px` : ''; promo.style.bottom = down ? '' : `${br.bottom - r.bottom}px`;
  promo.hidden = false;
  focus(promo.querySelector('button'));
  promo.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; promo.hidden = true; play({ from, to, promotion: b.dataset.t }); };
  promo.onkeydown = (e) => { if (e.key === 'Escape') { promo.hidden = true; select(null); } };
}

// ---------------- Input: tap, drag, keyboard ----------------
let drag = null;
boardEl.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.sq'); if (!el || !promo.hidden) return;
  const sq = el.dataset.sq, p = game.get(sq);
  cursor = sq;
  if (selected && selected !== sq && legalFrom.some((m) => m.to === sq)) { tryMove(selected, sq); return; }
  if (p && p.color === game.turn() && canMove()) {
    select(sq);
    const pc = el.querySelector('.pc');
    if (pc) { drag = { from: sq, pc, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId }; boardEl.setPointerCapture(e.pointerId); }
  } else select(null);
});
boardEl.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 6) return;
  drag.moved = true; drag.pc.classList.add('drag');
  drag.pc.style.transform = `translate(${dx}px, ${dy}px) scale(1.12)`;
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  d.pc.classList.remove('drag'); d.pc.style.transform = '';
  if (!d.moved) return;
  const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.sq');
  if (el && el.dataset.sq !== d.from && tryMove(d.from, el.dataset.sq)) return;
  render();
}
boardEl.addEventListener('pointerup', endDrag);
boardEl.addEventListener('pointercancel', endDrag);
boardEl.addEventListener('keydown', (e) => {
  const f = FILES.indexOf(cursor[0]), r = Number(cursor[1]) - 1, s = flipped ? -1 : 1;
  const mv = { ArrowUp: [0, s], ArrowDown: [0, -s], ArrowLeft: [-s, 0], ArrowRight: [s, 0] }[e.key];
  if (mv) {
    e.preventDefault();
    const nf = Math.min(7, Math.max(0, f + mv[0])), nr = Math.min(7, Math.max(0, r + mv[1]));
    cursor = FILES[nf] + (nr + 1); render(); squares[cursor].focus();
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (selected && legalFrom.some((m) => m.to === cursor)) tryMove(selected, cursor);
    else select(selected === cursor ? null : cursor);
  }
});

// ---------------- Buttons and setup ----------------
function save() { if (!over) store.set('game', { pgn: game.pgn(), cfg, you }); }
function newGame(c) {
  cfg = { ...c }; store.set('cfg', cfg);
  token++; thinking = false; over = null; selected = null; legalFrom = []; hintSq = null;
  game = new Chess();
  you = cfg.opp === 'friend' ? 'w' : cfg.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : cfg.color;
  flipped = cfg.opp === 'cpu' && you === 'b';
  cursor = you === 'w' ? 'e2' : 'e7';
  orient(); render();
  $('#over').hidden = true; $('#setup').hidden = true;
  if (cfg.opp === 'cpu' && cfg.level !== 'beginner') { engine.load().then(() => engine.newGame()).catch(() => { $('#engineErr').hidden = false; }); }
  if (cfg.opp === 'cpu' && you === 'b') computerMove();
  store.del('game'); save();
  say(cfg.opp === 'cpu' ? `New game against ${LEVELS[cfg.level].label}. You play ${you === 'w' ? 'white' : 'black'}.` : 'New game for two players.');
}
function resume(saved) {
  cfg = saved.cfg; you = saved.you; game = new Chess();
  try { game.loadPgn(saved.pgn); } catch { newGame(cfg); return; }
  over = null; flipped = cfg.opp === 'cpu' && you === 'b'; cursor = you === 'w' ? 'e2' : 'e7';
  orient(); render(); $('#setup').hidden = true;
  if (cfg.opp === 'cpu' && cfg.level !== 'beginner') engine.load().catch(() => { $('#engineErr').hidden = false; });
  if (cfg.opp === 'cpu' && game.turn() !== you) computerMove();
}
function undo() {
  if (cfg.opp === 'cpu' && cfg.level === 'impossible') return;
  token++; thinking = false; hintSq = null; selected = null; legalFrom = [];
  if (over) { over = null; $('#over').hidden = true; }
  game.undo();
  if (cfg.opp === 'cpu' && game.turn() !== you) game.undo();
  save(); render();
}

const setup = $('#setup');
function openSetup() {
  const saved = store.get('game', null);
  $('#resume').hidden = !saved || (!!over);
  for (const el of setup.querySelectorAll('[name=opp]')) el.checked = el.value === cfg.opp;
  for (const el of setup.querySelectorAll('[name=level]')) el.checked = el.value === cfg.level;
  for (const el of setup.querySelectorAll('[name=color]')) el.checked = el.value === cfg.color;
  for (const k in LEVELS) { const s = stats[k]; const el = setup.querySelector(`[data-stat="${k}"]`); if (el) el.textContent = s ? `${s.w}–${s.l}–${s.d}` : ''; }
  syncSetup();
  $('#over').hidden = true; setup.hidden = false;
  focus(setup.querySelector('[name=opp]:checked'));
}
function syncSetup() { const cpu = setup.querySelector('[name=opp]:checked')?.value !== 'friend'; $('#cpuOpts').hidden = !cpu; }
setup.addEventListener('change', syncSetup);
$('#start').addEventListener('click', () => newGame({
  opp: setup.querySelector('[name=opp]:checked').value,
  level: setup.querySelector('[name=level]:checked').value,
  color: setup.querySelector('[name=color]:checked').value,
}));
$('#resume').addEventListener('click', () => resume(store.get('game')));
$('#newBtn').addEventListener('click', openSetup);
$('#overNew').addEventListener('click', openSetup);
$('#overClose').addEventListener('click', () => { $('#over').hidden = true; });
$('#undoBtn').addEventListener('click', undo);
$('#hintBtn').addEventListener('click', hint);
$('#flipBtn').addEventListener('click', () => { flipped = !flipped; orient(); render(); });
$('#resignBtn').addEventListener('click', () => {
  if (over || cfg.opp === 'friend') { openSetup(); return; }
  if (game.history().length === 0) { openSetup(); return; }
  token++; thinking = false;
  finish('loss', 'You resigned. Stockfish wins.');
});
const help = $('#help');
$('#helpBtn').addEventListener('click', () => { help.showModal ? help.showModal() : help.setAttribute('open', ''); $('#helpTitle').focus(); });
$('#helpClose').addEventListener('click', () => help.close());

// Pause: the engine stops thinking while the game is hidden or the portal pauses it.
function pauseAll() { if (thinking) engine.stop(); }
if (SL) { try { SL.onPause(pauseAll); } catch { /* no shim */ } }

// ---------------- Boot ----------------
orient(); render();
openSetup();
if (cfg.level !== 'beginner' || store.get('game', null)) setTimeout(() => engine.load().catch(() => {}), 600); // warm the engine in the background
requestAnimationFrame(() => requestAnimationFrame(() => { if (SL && SL.ready) SL.ready(); }));

if (DEBUG) window.__chess = {
  newGame, get fen() { return game.fen(); }, get over() { return over; }, get thinking() { return thinking; }, get you() { return you; },
  play: (from, to, promotion) => play({ from, to, promotion }), engine, game: () => game,
};
