// Our own 5×7 pixel font and pixel icons, drawn with canvas and cached.
const G = {
  A: '.###.|#...#|#...#|#####|#...#|#...#|#...#', B: '####.|#...#|#...#|####.|#...#|#...#|####.', C: '.###.|#...#|#....|#....|#....|#...#|.###.',
  D: '####.|#...#|#...#|#...#|#...#|#...#|####.', E: '#####|#....|#....|####.|#....|#....|#####', F: '#####|#....|#....|####.|#....|#....|#....',
  G: '.###.|#...#|#....|#.###|#...#|#...#|.####', H: '#...#|#...#|#...#|#####|#...#|#...#|#...#', I: '###|.#.|.#.|.#.|.#.|.#.|###',
  J: '..###|...#.|...#.|...#.|#..#.|#..#.|.##..', K: '#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#', L: '#....|#....|#....|#....|#....|#....|#####',
  M: '#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#', N: '#...#|#...#|##..#|#.#.#|#..##|#...#|#...#', O: '.###.|#...#|#...#|#...#|#...#|#...#|.###.',
  P: '####.|#...#|#...#|####.|#....|#....|#....', Q: '.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#', R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#',
  S: '.####|#....|#....|.###.|....#|....#|####.', T: '#####|..#..|..#..|..#..|..#..|..#..|..#..', U: '#...#|#...#|#...#|#...#|#...#|#...#|.###.',
  V: '#...#|#...#|#...#|#...#|#...#|.#.#.|..#..', W: '#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.', X: '#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
  Y: '#...#|#...#|.#.#.|..#..|..#..|..#..|..#..', Z: '#####|....#|...#.|..#..|.#...|#....|#####',
  0: '.###.|#...#|#..##|#.#.#|##..#|#...#|.###.', 1: '..#..|.##..|..#..|..#..|..#..|..#..|.###.', 2: '.###.|#...#|....#|...#.|..#..|.#...|#####',
  3: '####.|....#|....#|.###.|....#|....#|####.', 4: '...#.|..##.|.#.#.|#..#.|#####|...#.|...#.', 5: '#####|#....|####.|....#|....#|#...#|.###.',
  6: '.###.|#....|#....|####.|#...#|#...#|.###.', 7: '#####|....#|...#.|..#..|.#...|.#...|.#...', 8: '.###.|#...#|#...#|.###.|#...#|#...#|.###.',
  9: '.###.|#...#|#...#|.####|....#|....#|.###.',
  '.': '.|.|.|.|.|#|#', ',': '..|..|..|..|.#|.#|#.', '!': '#|#|#|#|#|.|#', '?': '.###.|#...#|....#|..##.|..#..|.....|..#..',
  ':': '.|#|#|.|#|#|.', '-': '....|....|....|####|....|....|....', '+': '.....|..#..|..#..|#####|..#..|..#..|.....',
  '/': '....#|....#|...#.|..#..|.#...|#....|#....', '%': '##..#|##..#|...#.|..#..|.#...|#..##|#..##', "'": '#|#|.|.|.|.|.',
  '(': '..#|.#.|#..|#..|#..|.#.|..#', ')': '#..|.#.|..#|..#|..#|.#.|#..', '*': '.....|.....|#...#|.#.#.|..#..|.#.#.|#...#',
  '>': '#...|.#..|..#.|...#|..#.|.#..|#...', '<': '...#|..#.|.#..|#...|.#..|..#.|...#', '=': '....|....|####|....|####|....|....',
};
const glyphs = {};
for (const [ch, s] of Object.entries(G)) {
  const rows = s.split('|');
  glyphs[ch] = { w: rows[0].length, rows: rows.map((r) => [...r].map((c) => c === '#')) };
}
glyphs[' '] = { w: 3, rows: Array.from({ length: 7 }, () => [false, false, false]) };
const DIGIT = /[0-9]/;

export function measure(str) {
  let w = 0;
  for (const ch of String(str).toUpperCase()) { const g = glyphs[ch] || glyphs['?']; w += (DIGIT.test(ch) ? 5 : g.w) + 1; }
  return Math.max(0, w - 1);
}

const cache = new Map();
/**
 * Rasterise text at 1× into a canvas with a dark outline and a drop shadow.
 * fill may be a colour or [top, bottom] for a two-tone vertical gradient.
 */
export function textImage(str, fill = '#fff', outline = '#1b1d2b', shadow = true) {
  str = String(str).toUpperCase();
  const key = str + '|' + fill + '|' + outline + '|' + shadow;
  let c = cache.get(key);
  if (c) return c;
  const w = measure(str) + 2, h = 7 + 2 + (shadow ? 1 : 0);
  c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = h;
  const x = c.getContext('2d');
  const mask = new Uint8Array(w * h);
  let cx = 1;
  for (const ch of str) {
    const g = glyphs[ch] || glyphs['?'], gw = DIGIT.test(ch) ? 5 : g.w, off = DIGIT.test(ch) ? Math.floor((5 - g.w) / 2) : 0;
    for (let r = 0; r < 7; r++) for (let k = 0; k < g.w; k++) if (g.rows[r][k]) mask[(r + 1) * w + cx + k + off] = 1;
    cx += gw + 1;
  }
  if (outline) {
    if (shadow) { x.fillStyle = 'rgba(0,0,0,0.45)'; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w; i++) if (mask[j * w + i]) x.fillRect(i, j + 2, 1, 1); }
    x.fillStyle = outline;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (mask[j * w + i]) x.fillRect(i - 1, j - 1, 3, 3);
  }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (mask[j * w + i]) {
    x.fillStyle = Array.isArray(fill) ? (j <= 4 ? fill[0] : fill[1]) : fill;
    x.fillRect(i, j, 1, 1);
  }
  if (cache.size > 400) cache.delete(cache.keys().next().value);
  cache.set(key, c);
  return c;
}
/** Draw text at an integer scale. align: 0 left, 0.5 centre, 1 right. Returns width in device px. */
export function drawText(ctx, str, x, y, scale, fill, align = 0, outline, alpha = 1) {
  const img = textImage(str, fill, outline === undefined ? '#1b1d2b' : outline);
  const w = img.width * scale;
  if (alpha < 1) ctx.globalAlpha = alpha;
  ctx.drawImage(img, Math.round(x - w * align), Math.round(y), w, img.height * scale);
  if (alpha < 1) ctx.globalAlpha = 1;
  return w;
}

// ---- icons: one character per pixel, mapped through a palette ----
const ICONS = {
  crab: ['..o...o..', '..o...o..', 'rr.rrr.rr', 'r.rRRRr.r', '.rRRRRRr.', '.l.rrr.l.', 'l..l.l..l'],
  dollar: ['..ccc..', '.cdcdc.', 'cdcccdc', 'ccdddcc', 'cdcccdc', '.cdcdc.', '..ccc..'],
  heart: ['.rr.rr.', 'rRRrRRr', 'rRRRRRr', 'rRRRRRr', '.rRRRr.', '..rRr..', '...r...'],
  siren: ['..bbb..', '.bBwBb.', '.bBBBb.', '.bBBBb.', 'ggggggg', 'g.....g', 'ggggggg'],
  glass: ['ggggg', '.sss.', '..s..', '..s..', '.s.s.', 's...s', 'ggggg'],
  star: ['...y...', '..yYy..', 'yyyYyyy', '.yYYYy.', '..yYy..', '.yy.yy.', 'y.....y'],
  slam: ['...w...', '..www..', '.w.w.w.', '...w...', 'w..w..w', '.w...w.', 'w.w.w.w'],
  dash: ['.......', 'ww..w..', '..ww.w.', 'wwww.ww', '..ww.w.', 'ww..w..', '.......'],
};
const PAL = { o: '#ffffff', r: '#e4572e', R: '#ff8a4c', l: '#c8432a', c: '#f3e2b6', d: '#c9a96a', b: '#2f5fc4', B: '#ff3b3b', w: '#ffffff', g: '#3a3f4b', s: '#f3d99b', y: '#ffb21f', Y: '#fff2a8' };
const icache = new Map();
export function icon(name, tint) {
  const key = name + (tint || '');
  let c = icache.get(key); if (c) return c;
  const rows = ICONS[name], h = rows.length, w = rows[0].length;
  c = document.createElement('canvas'); c.width = w + 2; c.height = h + 2;
  const x = c.getContext('2d');
  x.fillStyle = '#1b1d2b';
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (rows[j][i] !== '.') x.fillRect(i, j, 3, 3);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = rows[j][i]; if (p === '.') continue; x.fillStyle = tint && p === 'w' ? tint : PAL[p]; x.fillRect(i + 1, j + 1, 1, 1); }
  icache.set(key, c);
  return c;
}
export function drawIcon(ctx, name, x, y, scale, tint) {
  const c = icon(name, tint);
  ctx.drawImage(c, Math.round(x), Math.round(y), c.width * scale, c.height * scale);
  return c.width * scale;
}
/** Render text into a <canvas> element for DOM headings (crisp, scaled with CSS). */
export function pixCanvas(str, fill, outline = '#1b1d2b') {
  const img = textImage(str, fill, outline);
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  c.getContext('2d').drawImage(img, 0, 0);
  c.style.width = img.width + 'em'; c.style.height = img.height + 'em';
  c.style.imageRendering = 'pixelated';
  c.setAttribute('aria-hidden', 'true');
  return c;
}
