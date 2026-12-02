// The driving HUD, drawn each frame on a 2D canvas: stage clock with the live
// gap to the ghost, pace-note card, stage map, speedometer with gear and revs,
// progress bar, countdown lights and centre messages.
import { fmtTime, fmtDelta, clamp } from './util.js';

export function createHud(canvas) {
  const g = canvas.getContext('2d');
  let W = 1, H = 1, dpr = 1, u = 1;
  let map = null;
  function resize(w, h, ratio) {
    dpr = ratio; W = Math.round(w * dpr); H = Math.round(h * dpr); canvas.width = W; canvas.height = H;
    u = Math.max(0.62, Math.min(1.25, Math.min(w / 900, h / 560))) * dpr;
  }
  function setStage(st) {
    const step = Math.max(1, Math.floor(st.N / 220)), pts = [];
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let i = 0; i < st.N; i += step) { pts.push([st.x[i], st.z[i]]); x0 = Math.min(x0, st.x[i]); x1 = Math.max(x1, st.x[i]); z0 = Math.min(z0, st.z[i]); z1 = Math.max(z1, st.z[i]); }
    if (!st.loop) pts.push([st.x[st.N - 1], st.z[st.N - 1]]);
    map = { pts, x0, x1, z0, z1, loop: st.loop };
  }
  const font = (px, w = 800, it = true) => `${it ? 'italic ' : ''}${w} ${Math.round(px * u)}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  function panel(x, y, w, h, r = 10, a = 0.55) {
    g.fillStyle = `rgba(10,14,26,${a})`; g.beginPath(); g.roundRect(x, y, w, h, r * u); g.fill();
  }
  function text(t, x, y, px, col = '#fff', align = 'left', w = 800, it = true) {
    g.font = font(px, w, it); g.textAlign = align; g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillText(t, x + 1.5 * u, y + 2 * u); g.fillStyle = col; g.fillText(t, x, y);
  }
  function arrow(cx, cy, sz, n) {
    g.save(); g.translate(cx, cy); g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = sz * 0.16;
    if (n.crest) {
      g.beginPath(); g.moveTo(-sz * 0.6, sz * 0.35); g.quadraticCurveTo(0, -sz * 0.6, sz * 0.6, sz * 0.35); g.stroke();
      if (n.jump) { g.beginPath(); g.moveTo(0, -sz * 0.75); g.lineTo(-sz * 0.18, -sz * 0.45); g.lineTo(sz * 0.18, -sz * 0.45); g.closePath(); g.fill(); }
      g.restore(); return;
    }
    const dir = n.dir === 'left' ? -1 : 1;
    g.scale(dir, 1);
    let ex, ey, ang;
    g.beginPath(); g.moveTo(-sz * 0.15, sz * 0.6);
    if (n.sev === 'hairpin') { g.lineTo(-sz * 0.15, -sz * 0.1); g.arc(sz * 0.12, -sz * 0.1, sz * 0.27, Math.PI, 0, false); g.lineTo(sz * 0.39, sz * 0.2); ex = sz * 0.39; ey = sz * 0.3; ang = Math.PI / 2; }
    else if (n.sev === 'square') { g.lineTo(-sz * 0.15, -sz * 0.25); g.lineTo(sz * 0.45, -sz * 0.25); ex = sz * 0.55; ey = -sz * 0.25; ang = 0; }
    else { const k = (7 - n.sev) / 6; const a = 0.35 + k * 1.15; const R = sz * 0.85; const cx2 = -sz * 0.15 + R, cy2 = sz * 0.6 - sz * 0.25; g.lineTo(-sz * 0.15, sz * 0.35); g.arc(cx2, cy2, R, Math.PI, Math.PI + a, false); ex = cx2 - Math.cos(a) * R; ey = cy2 - Math.sin(a) * R; ang = a - Math.PI / 2; }
    g.stroke();
    g.translate(ex, ey); g.rotate(ang); g.beginPath(); g.moveTo(sz * 0.2, 0); g.lineTo(-sz * 0.12, -sz * 0.2); g.lineTo(-sz * 0.12, sz * 0.2); g.closePath(); g.fill();
    g.restore();
  }
  function draw(s) {
    g.clearRect(0, 0, W, H);
    if (!s.show) return;
    const m = 14 * u, top = s.topPad * dpr;
    // ---- clock (top left) ----
    const cw = 200 * u, ch = s.delta != null ? 74 * u : 56 * u;
    panel(m, m, cw, ch);
    text(fmtTime(s.t), m + 14 * u, m + 38 * u, 32, '#fff', 'left', 900, false);
    text(s.stageLabel, m + 14 * u, m + 52 * u + (s.delta != null ? 0 : 0), 11, 'rgba(255,255,255,0.7)', 'left', 700, false);
    if (s.delta != null) {
      const good = s.delta <= 0;
      text(fmtDelta(s.delta), m + 14 * u, m + 68 * u, 14, good ? '#6ee68a' : '#ff7a6a', 'left', 900, false);
      text('vs ghost', m + 80 * u, m + 68 * u, 11, 'rgba(255,255,255,0.6)', 'left', 700, false);
    }
    // ---- pace notes (top centre) ----
    if (s.note) {
      const nw = Math.min(W - 2 * m - 2 * cw * 0.0, 330 * u), nh = 66 * u, nx = (W - nw) / 2, ny = s.narrow ? m + ch + 10 * u : m;
      panel(nx, ny, nw, nh, 12, 0.62);
      const near = clamp(1 - s.noteDist / 160, 0, 1);
      g.fillStyle = s.note.sev === 'hairpin' || s.note.sev === 1 || s.note.sev === 'square' || (s.note.mods || []).includes('caution') ? 'rgba(255,90,60,0.9)' : 'rgba(255,190,60,0.9)';
      g.beginPath(); g.roundRect(nx, ny, nh, nh, 12 * u); g.fill();
      arrow(nx + nh / 2, ny + nh / 2, nh * 0.62, s.note);
      text(s.note.text.toUpperCase(), nx + nh + 12 * u, ny + 30 * u, 17, '#fff', 'left', 900);
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(nx + nh + 12 * u, ny + 42 * u, nw - nh - 26 * u, 5 * u);
      g.fillStyle = '#ffd25a'; g.fillRect(nx + nh + 12 * u, ny + 42 * u, (nw - nh - 26 * u) * near, 5 * u);
      text(s.noteDist > 5 ? Math.round(s.noteDist / 10) * 10 + ' m' : 'now', nx + nh + 12 * u, ny + 60 * u, 11, 'rgba(255,255,255,0.75)', 'left', 700, false);
      if (s.note2) text('then ' + s.note2.text.toLowerCase(), nx + nw - 12 * u, ny + 60 * u, 11, 'rgba(255,255,255,0.75)', 'right', 700, false);
    }
    // ---- map (top right, below the buttons) ----
    if (map && !s.hideMap) {
      const mw = (s.narrow ? 96 : 128) * u, mh = mw * 0.8, mx = W - m - mw, my = top + m * 0.5;
      panel(mx, my, mw, mh, 10, 0.45);
      const pad = 9 * u, sx = (mw - pad * 2) / (map.x1 - map.x0 || 1), sz = (mh - pad * 2) / (map.z1 - map.z0 || 1), sc = Math.min(sx, sz);
      const ox = mx + (mw - (map.x1 - map.x0) * sc) / 2, oz = my + (mh - (map.z1 - map.z0) * sc) / 2;
      const P = (x, z) => [ox + (x - map.x0) * sc, oz + (z - map.z0) * sc];
      g.lineJoin = 'round'; g.lineCap = 'round';
      g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 5 * u; g.beginPath();
      map.pts.forEach(([x, z], i) => { const [a, b] = P(x, z); i ? g.lineTo(a, b) : g.moveTo(a, b); }); if (map.loop) g.closePath(); g.stroke();
      g.strokeStyle = '#ffffff'; g.lineWidth = 2 * u; g.stroke();
      const dot = (x, z, col, r) => { const [a, b] = P(x, z); g.fillStyle = '#0b0f1a'; g.beginPath(); g.arc(a, b, r + 1.5 * u, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); };
      if (!map.loop) { const e = map.pts[map.pts.length - 1]; dot(e[0], e[1], '#ff5a5a', 3 * u); }
      if (s.ghost) dot(s.ghost[0], s.ghost[1], '#9fd4ff', 3.5 * u);
      if (s.car) dot(s.car[0], s.car[1], '#ffd25a', 4.5 * u);
    }
    // ---- speedometer ----
    const portrait = H > W, sr = 58 * u, scx = s.touch ? W / 2 : W - m - sr - 6 * u, scy = s.touch && portrait ? H - 176 * dpr - sr : H - m - sr - (s.touch ? 4 * u : 0);
    g.fillStyle = 'rgba(10,14,26,0.55)'; g.beginPath(); g.arc(scx, scy, sr, 0, 7); g.fill();
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    g.lineWidth = 7 * u; g.lineCap = 'butt';
    g.strokeStyle = 'rgba(255,255,255,0.15)'; g.beginPath(); g.arc(scx, scy, sr - 10 * u, a0, a1); g.stroke();
    const rk = clamp(s.rpmK, 0, 1);
    g.strokeStyle = rk > 0.9 ? '#ff5a4a' : rk > 0.75 ? '#ffb84a' : '#ffe08a';
    g.beginPath(); g.arc(scx, scy, sr - 10 * u, a0, a0 + (a1 - a0) * rk); g.stroke();
    text(String(Math.round(s.speed)), scx, scy + 8 * u, 30, '#fff', 'center', 900, false);
    text('km/h', scx, scy + 24 * u, 10, 'rgba(255,255,255,0.65)', 'center', 700, false);
    text(s.gear < 0 ? 'R' : String(s.gear), scx, scy - 20 * u, 15, '#ffd25a', 'center', 900, false);
    // ---- progress ----
    if (s.progress != null) {
      const pw = Math.min(W * 0.5, 420 * u), px = s.touch ? (W - pw) / 2 : m, py = s.touch ? scy - sr - 16 * u : H - m - 8 * u;
      g.fillStyle = 'rgba(10,14,26,0.5)'; g.fillRect(px, py, pw, 6 * u);
      g.fillStyle = '#ffd25a'; g.fillRect(px, py, pw * clamp(s.progress, 0, 1), 6 * u);
      for (const sp of s.splits || []) { g.fillStyle = '#fff'; g.fillRect(px + pw * sp - u, py - 2 * u, 2 * u, 10 * u); }
      if (s.ghostProgress != null) { g.fillStyle = '#9fd4ff'; g.fillRect(px + pw * clamp(s.ghostProgress, 0, 1) - 2 * u, py - 3 * u, 4 * u, 12 * u); }
      if (s.lapText) text(s.lapText, px, py - 8 * u, 12, '#fff', 'left', 800, false);
    }
    // ---- centre: countdown, splits and messages ----
    if (s.countdown != null) {
      const n = s.countdown, lw = 46 * u, gap = 12 * u, total = 3 * lw + 2 * gap, lx = (W - total) / 2, ly = H * 0.26;
      panel(lx - 14 * u, ly - 14 * u, total + 28 * u, lw + 28 * u, 14, 0.6);
      for (let i = 0; i < 3; i++) {
        const lit = n <= 0 ? 'go' : i < 3 - n + 1 ? 'red' : 'off';
        g.fillStyle = lit === 'go' ? '#46e070' : lit === 'red' ? '#ff3b2f' : 'rgba(255,255,255,0.12)';
        g.beginPath(); g.arc(lx + lw / 2 + i * (lw + gap), ly + lw / 2, lw / 2, 0, 7); g.fill();
      }
      if (n <= 0) text('GO!', W / 2, ly + lw + 60 * u, 44, '#46e070', 'center', 900);
    }
    if (s.split && s.split.a > 0) {
      g.globalAlpha = s.split.a;
      const good = s.split.delta == null || s.split.delta <= 0;
      text(s.split.title, W / 2, H * 0.34, 15, 'rgba(255,255,255,0.85)', 'center', 800);
      text(fmtTime(s.split.t), W / 2, H * 0.34 + 34 * u, 30, '#fff', 'center', 900, false);
      if (s.split.delta != null) text(fmtDelta(s.split.delta), W / 2, H * 0.34 + 58 * u, 20, good ? '#6ee68a' : '#ff7a6a', 'center', 900, false);
      g.globalAlpha = 1;
    }
    if (s.msg) {
      g.globalAlpha = s.msg.a ?? 1;
      text(s.msg.text, W / 2, H * 0.44, s.msg.size || 36, s.msg.color || '#fff', 'center', 900);
      if (s.msg.sub) text(s.msg.sub, W / 2, H * 0.44 + 28 * u, 15, 'rgba(255,255,255,0.85)', 'center', 700, false);
      g.globalAlpha = 1;
    }
    // rain on the lens in the bumper camera
    if (s.drops) for (const d of s.drops) { g.fillStyle = `rgba(200,215,235,${d.a})`; g.beginPath(); g.ellipse(d.x * W, d.y * H, d.r * u, d.r * u * 1.25, 0, 0, 7); g.fill(); g.fillStyle = `rgba(255,255,255,${d.a * 0.8})`; g.beginPath(); g.arc(d.x * W - d.r * 0.3 * u, d.y * H - d.r * 0.4 * u, d.r * 0.3 * u, 0, 7); g.fill(); }
  }
  return { resize, draw, setStage, get W() { return W; }, get H() { return H; } };
}
