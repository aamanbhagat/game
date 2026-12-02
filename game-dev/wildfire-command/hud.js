// HUD pieces drawn without three.js: unit icons and the minimap.
import { T } from './map.js';

const svg = (body, vb = '0 0 32 32') => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
export const ICON = {
  engine: svg('<rect x="3" y="12" width="16" height="10" rx="1.5" fill="#e0402f"/><path d="M19 15h5l4 4v3h-9z" fill="#e0402f"/><rect x="20.5" y="16" width="3.5" height="3" fill="#bfe3f5"/><rect x="4" y="9" width="14" height="2" rx="1" fill="#e8e8e8"/><rect x="3" y="17" width="16" height="1.6" fill="#fff"/><circle cx="8" cy="23.5" r="2.6" fill="#1b1d26"/><circle cx="23" cy="23.5" r="2.6" fill="#1b1d26"/>'),
  crew: svg('<circle cx="10" cy="9" r="3" fill="#f2c230"/><rect x="7" y="13" width="6" height="9" rx="2" fill="#f2c230"/><rect x="7.5" y="21" width="2" height="6" fill="#4a4636"/><rect x="10.5" y="21" width="2" height="6" fill="#4a4636"/><circle cx="21" cy="10" r="3" fill="#e8b820"/><rect x="18" y="14" width="6" height="8" rx="2" fill="#e8b820"/><rect x="18.5" y="21" width="2" height="6" fill="#4a4636"/><rect x="21.5" y="21" width="2" height="6" fill="#4a4636"/><path d="M24 14l5-6" stroke="#b08a52" stroke-width="2" stroke-linecap="round"/><path d="M27 7l3 2" stroke="#9aa" stroke-width="2.4" stroke-linecap="round"/>'),
  dozer: svg('<rect x="5" y="20" width="18" height="6" rx="3" fill="#2a2a30"/><rect x="7" y="12" width="14" height="8" fill="#f2b705"/><rect x="9" y="7" width="7" height="6" fill="#f2b705"/><rect x="10" y="8" width="5" height="3" fill="#3a4a5c"/><path d="M23 13h3v13h-3z" fill="#6a6a70"/><circle cx="9" cy="23" r="1.6" fill="#555"/><circle cx="19" cy="23" r="1.6" fill="#555"/>'),
  heli: svg('<ellipse cx="14" cy="16" rx="8" ry="5" fill="#e0402f"/><path d="M18 13a5 4 0 0 1 5 4h-5z" fill="#bfe3f5"/><rect x="2" y="14.5" width="8" height="2.4" fill="#e0402f"/><rect x="1" y="11" width="2.4" height="6" fill="#eee"/><rect x="4" y="7" width="24" height="1.6" rx=".8" fill="#2a2a30"/><rect x="13" y="8" width="2" height="4" fill="#2a2a30"/><path d="M9 22h12M11 21v-1M19 21v-1" stroke="#2a2a30" stroke-width="1.6"/><path d="M15 23v3" stroke="#222" stroke-width="1"/><path d="M12.5 26h5l-1 3h-3z" fill="#e86a2a"/>'),
  bus: svg('<rect x="3" y="9" width="26" height="13" rx="2.5" fill="#f2c51b"/><rect x="5" y="11.5" width="4" height="4" fill="#33465a"/><rect x="10.5" y="11.5" width="4" height="4" fill="#33465a"/><rect x="16" y="11.5" width="4" height="4" fill="#33465a"/><rect x="21.5" y="11.5" width="5.5" height="6" fill="#bfe3f5"/><circle cx="9" cy="23" r="2.6" fill="#1b1d26"/><circle cx="23" cy="23" r="2.6" fill="#1b1d26"/>'),
  police: svg('<path d="M4 18l3-6h14l5 6v4H4z" fill="#2747a8"/><path d="M8 13h12l3.5 5H6z" fill="#f2f2f2"/><path d="M9 14h4v3H7.5zM14.5 14h4.5l2 3h-6.5z" fill="#33465a"/><rect x="11" y="9.5" width="3" height="2.2" fill="#ff3b30"/><rect x="14" y="9.5" width="3" height="2.2" fill="#2f7bff"/><circle cx="9" cy="22.5" r="2.4" fill="#1b1d26"/><circle cx="21" cy="22.5" r="2.4" fill="#1b1d26"/>'),
  tanker: svg('<path d="M3 16.5c0-1.4 2-2.5 5-2.5h15l5 2.5-5 2.5H8c-3 0-5-1.1-5-2.5z" fill="#f2f2f2"/><path d="M23 14l5 2.5-5 2.5z" fill="#e0402f"/><path d="M12 15l4-10h3l-2 10zM12 18l4 9h3l-2-9z" fill="#e0402f"/><path d="M3 13l2 3.5h2.5L6 11z" fill="#e0402f"/><path d="M6 24c4-1 9-1 14 0" stroke="#e0443a" stroke-width="2.2" stroke-dasharray="2 2"/>'),
  person: svg('<circle cx="16" cy="9" r="4.5" fill="currentColor"/><rect x="10" y="15" width="12" height="13" rx="5" fill="currentColor"/>'),
  house: svg('<path d="M5 15L16 6l11 9v12H5z" fill="currentColor"/><rect x="13.5" y="19" width="5" height="8" fill="#14161f"/>'),
  flame: svg('<path d="M16 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-7 4-9 0 3 1 5 3 6-1-6 1-10 2-14z" fill="#ff7a2a"/><path d="M16 15c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1 1 2 1 2 0-3 0-4 1-6z" fill="#ffd36a"/>'),
};

const BASE = {
  [T.NONE]: '#968c78', [T.GRASS]: '#97b057', [T.CROP]: '#d6be66', [T.BRUSH]: '#788446', [T.FOREST]: '#46623a', [T.TOWN]: '#8aac5c', [T.HOUSE]: '#d8d0c0',
  [T.ROAD]: '#4e4e54', [T.WATER]: '#2f7fa8', [T.ROCK]: '#8e887c', [T.PAD]: '#c9c2b2', [T.SAND]: '#d6c896',
};

export function createMinimap(canvas) {
  const ctx = canvas.getContext('2d');
  let base = null, img = null, W = 1, H = 1;
  function build(sim) {
    W = sim.W; H = sim.H; canvas.width = W; canvas.height = H;
    base = new Uint8ClampedArray(W * H * 4);
    const tmp = document.createElement('canvas').getContext('2d');
    for (let i = 0; i < W * H; i++) {
      const t = sim.map.bridge[i] ? T.ROAD : sim.map.type[i];
      tmp.fillStyle = BASE[t] || '#888'; tmp.fillRect(0, 0, 1, 1);
      const d = tmp.getImageData(0, 0, 1, 1).data, k = 0.9 + (sim.map.h[i] / Math.max(1, sim.map.relief)) * 0.2;
      base[i * 4] = d[0] * k; base[i * 4 + 1] = d[1] * k; base[i * 4 + 2] = d[2] * k; base[i * 4 + 3] = 255;
    }
    img = ctx.createImageData(W, H);
  }
  function draw(sim, poly, selected, t) {
    if (!img) return;
    const a = img.data; a.set(base);
    const { fire, brk, ret, heat } = sim, N = W * H;
    for (let i = 0; i < N; i++) {
      const f = fire[i], o = i * 4;
      if (f === 1) { const k = 0.7 + 0.3 * Math.sin(t * 9 + i); a[o] = 255; a[o + 1] = 90 + heat[i] * 120 * k; a[o + 2] = 20; }
      else if (f === 2) { a[o] = 34; a[o + 1] = 30; a[o + 2] = 28; }
      else if (f === 3) { a[o] = 74; a[o + 1] = 62; a[o + 2] = 52; }
      else if (brk[i]) { a[o] = 150; a[o + 1] = 112; a[o + 2] = 70; }
      if (ret[i] > 0.05 && f !== 1) { a[o] = a[o] * 0.5 + 110; a[o + 1] *= 0.6; a[o + 2] *= 0.6; }
    }
    for (const o of sim.houses) {
      const i = Math.floor(o.y) * W + Math.floor(o.x), p = i * 4;
      const c = o.state === 'lost' ? [20, 18, 16] : o.state === 'burning' ? [255, 60, 30] : o.residents > 0 ? [255, 255, 255] : [235, 225, 205];
      a[p] = c[0]; a[p + 1] = c[1]; a[p + 2] = c[2];
    }
    ctx.putImageData(img, 0, 0);
    // units as dots, the view as a quad
    for (const u of sim.units) {
      ctx.fillStyle = u.sel ? '#7cfc4a' : u.type === 'heli' ? '#7fdcff' : '#ffffff';
      ctx.fillRect(u.x - 1, u.y - 1, 2.2, 2.2);
    }
    for (const p of sim.planes) { ctx.fillStyle = '#ff5a4a'; ctx.fillRect(p.x0 + p.dx * p.s - 1, p.y0 + p.dy * p.s - 1, 2.5, 2.5); }
    if (poly) {
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(0.6, W / 110); ctx.beginPath();
      poly.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
    }
    void selected;
  }
  return { build, draw };
}
