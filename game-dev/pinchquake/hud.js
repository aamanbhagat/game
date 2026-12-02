// The in-game HUD, drawn every frame on a 2D canvas with our pixel font.
import { drawText, drawIcon, measure } from './pixel.js';

const INK = '#1b1d2b';
export function createHud(canvas) {
  const ctx = canvas.getContext('2d');
  let W = 1, H = 1, u = 3, dpr = 1;
  function resize(w, h, ratio) {
    dpr = ratio; W = Math.round(w * dpr); H = Math.round(h * dpr);
    canvas.width = W; canvas.height = H;
    const uc = Math.min(3.2, Math.max(1.3, Math.min(w / 330, h / 200)));
    u = Math.max(1, Math.round(uc * dpr));
    ctx.imageSmoothingEnabled = false;
  }
  function panel(x, y, w, h, a = 0.5) {
    ctx.fillStyle = `rgba(20,22,40,${a})`;
    ctx.fillRect(x + u, y, w - 2 * u, h); ctx.fillRect(x, y + u, w, h - 2 * u);
  }
  function bar(x, y, w, h, k, col, hi, back = 'rgba(0,0,0,0.45)', seg = 0) {
    ctx.fillStyle = INK; ctx.fillRect(x - u, y - u, w + 2 * u, h + 2 * u);
    ctx.fillStyle = back; ctx.fillRect(x, y, w, h);
    const fw = Math.round(w * Math.max(0, Math.min(1, k)));
    ctx.fillStyle = col; ctx.fillRect(x, y, fw, h);
    ctx.fillStyle = hi; ctx.fillRect(x, y, fw, u);
    if (seg) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let sx = x + seg; sx < x + w; sx += seg) ctx.fillRect(sx, y, Math.max(1, u >> 1), h); }
  }
  const fmt = (n) => Math.floor(n).toLocaleString('en');
  const clock = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  function draw(s) {
    ctx.clearRect(0, 0, W, H);
    if (!s.show) { drawStick(s); return; }
    const m = 3 * u;
    // --- top left: size card ---
    const pw = Math.max(92 * u, (16 + measure(s.tierName) + 30) * u), ph = 36 * u;
    panel(m, m, pw, ph);
    drawIcon(ctx, 'crab', m + 3 * u, m + 3 * u, u);
    drawText(ctx, s.tierName, m + 16 * u, m + 3 * u, u, ['#fff4d6', '#ffd27a']);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = INK; ctx.fillRect(m + pw - 5 * u - (5 - i) * 4 * u, m + 4 * u, 3 * u, 3 * u); ctx.fillStyle = i <= s.tier ? '#ffb347' : 'rgba(255,255,255,0.18)'; ctx.fillRect(m + pw - 5 * u - (5 - i) * 4 * u + Math.ceil(u / 2), m + 4 * u + Math.ceil(u / 2), 2 * u, 2 * u); }
    const bw = 62 * u;
    bar(m + 4 * u, m + 16 * u, bw, 5 * u, s.tierProg, '#7ee06d', '#c8ffb5', undefined, 8 * u);
    drawText(ctx, s.tier >= 5 ? 'MAX' : Math.floor(s.tierProg * 100) + '%', m + 4 * u + bw + 4 * u, m + 15 * u, u, '#c8ffb5');
    drawIcon(ctx, 'heart', m + 3 * u, m + 25 * u, u);
    const hk = s.health / s.maxHealth;
    bar(m + 13 * u, m + 27 * u, 53 * u, 5 * u, hk, hk < 0.3 && Math.floor(s.time * 5) % 2 ? '#ffffff' : '#ff5f6a', '#ffb3b8', undefined, 0);
    drawText(ctx, String(Math.ceil(s.health)), m + 70 * u, m + 26 * u, u, '#ffd0d3');
    // --- top centre: score and chain ---
    // on narrow screens the score sits under the size card instead of between the corners
    const narrow = W / 2 - 46 * u < m + pw + 2 * u, sy0 = narrow ? m + ph + 4 * u : m;
    drawText(ctx, fmt(s.score), W / 2, sy0, 2 * u, ['#ffffff', '#fff0c2'], 0.5);
    if (s.chain >= 2) {
      const pal = ['#ffd23f', '#ff8a4c', '#ff5f9e', '#7ee0ff'], c = pal[Math.floor(s.time * 8) % 4];
      const y = sy0 + 22 * u;
      drawText(ctx, 'CHAIN *' + s.chain, W / 2, y, s.chain >= 10 ? 2 * u : u + Math.ceil(u / 2), c, 0.5);
      const cw = 40 * u; ctx.fillStyle = INK; ctx.fillRect(W / 2 - cw / 2 - u, y + (s.chain >= 10 ? 22 : 15) * u - u, cw + 2 * u, 3 * u);
      ctx.fillStyle = c; ctx.fillRect(W / 2 - cw / 2, y + (s.chain >= 10 ? 22 : 15) * u, cw * Math.max(0, s.chainK), u);
    }
    // --- top right: timer, sand dollars, alarm (below the DOM buttons) ---
    const rw = 60 * u, rx = W - m - rw, ry = s.topRight;
    const rh = s.rampage ? 40 * u : 16 * u;
    panel(rx, ry, rw, rh);
    let yy = ry + 3 * u;
    if (s.rampage) {
      drawIcon(ctx, 'glass', rx + 3 * u, yy, u);
      const low = s.timeLeft < 15;
      drawText(ctx, clock(s.timeLeft), rx + 12 * u, yy, u + (low ? Math.ceil(u / 3) : 0), low && Math.floor(s.time * 4) % 2 ? '#ff6b6b' : '#ffffff');
      yy += 12 * u;
    }
    drawIcon(ctx, 'dollar', rx + 3 * u, yy, u);
    drawText(ctx, fmt(s.money), rx + 12 * u, yy, u, '#f6e3a8');
    yy += 12 * u;
    if (s.rampage) {
      drawIcon(ctx, 'siren', rx + 3 * u, yy, u, undefined);
      const cols = ['#7ee06d', '#ffd23f', '#ff9a3c', '#ff4d4d'];
      for (let i = 0; i < 4; i++) {
        const sx = rx + 12 * u + i * 11 * u, k = Math.max(0, Math.min(1, (s.heat - [0, 20, 45, 70][i]) / ([20, 25, 25, 22][i])));
        ctx.fillStyle = INK; ctx.fillRect(sx - u, yy + u, 10 * u + u, 7 * u);
        ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(sx, yy + 2 * u, 9 * u, 5 * u);
        ctx.fillStyle = cols[i]; ctx.fillRect(sx, yy + 2 * u, Math.round(9 * u * k), 5 * u);
      }
    }
    if (s.alarmLabel) drawText(ctx, s.alarmLabel, rx + rw, ry + rh + 2 * u, u, s.alarmColor, 1, undefined, s.alarmA);
    // --- bottom centre: bonus goal ---
    if (s.bonus) {
      const b = s.bonus, txt = `${b.text}  ${Math.min(b.have, b.n)}/${b.n}`;
      const tw = measure(txt) * u + 16 * u, bx = Math.round(W / 2 - tw / 2), by = H - m - 20 * u - s.bottomPad;
      panel(bx, by, tw, 18 * u, 0.6);
      drawIcon(ctx, 'star', bx + 3 * u, by + 3 * u, u);
      drawText(ctx, txt, bx + 13 * u, by + 3 * u, u, b.done ? '#7ee06d' : '#ffffff');
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(bx + 3 * u, by + 13 * u, tw - 6 * u, 2 * u);
      ctx.fillStyle = b.left < 8 ? '#ff6b6b' : '#ffd23f'; ctx.fillRect(bx + 3 * u, by + 13 * u, (tw - 6 * u) * Math.max(0, b.left / b.time), 2 * u);
    }
    // --- popups and banners ---
    for (const p of s.popups) drawText(ctx, p.text, p.x, p.y, p.big ? 2 * u : u + (u > 2 ? 1 : 0), p.color, 0.5, undefined, p.a);
    for (const b of s.banners) {
      const y = H * 0.24 + b.row * 26 * u - (1 - Math.min(1, b.t * 4)) * 8 * u;
      drawText(ctx, b.text, W / 2, y, b.small ? u + Math.ceil(u / 2) : 2 * u, b.color, 0.5, undefined, Math.min(1, b.life * 2.5, b.t * 6));
      if (b.sub) drawText(ctx, b.sub, W / 2, y + (b.small ? 14 : 24) * u, u, '#ffffff', 0.5, undefined, Math.min(1, b.life * 2.5, b.t * 6));
    }
    drawStick(s);
  }
  function drawStick(s) {
    const j = s.stick;
    if (!j) return;
    const R = 44 * dpr, r = 20 * dpr;
    ctx.lineWidth = 3 * dpr;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.fillStyle = 'rgba(20,22,40,0.25)';
    ctx.beginPath(); ctx.arc(j.bx * dpr, j.by * dpr, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = j.active ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(j.kx * dpr, j.ky * dpr, r, 0, Math.PI * 2); ctx.fill();
  }
  return { resize, draw, get u() { return u; }, get W() { return W; }, get H() { return H; } };
}
