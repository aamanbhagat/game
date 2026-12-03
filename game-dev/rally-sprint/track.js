// Turns a stage into meshes: the road ribbon (banked, textured per surface),
// terrain ribbons either side (clamped so neighbouring parts of the road never
// overlap), barriers, marker posts, chevrons, trees, rocks, spectators,
// gantries, water and patches. Everything is generated; nothing is loaded.
import * as THREE from 'three';
import { DS, COLS, NC, B_RAIL, B_ROCK, B_TREES, B_SNOW, B_WALL, S_TARMAC, S_GRAVEL, S_SNOW, S_MUD, S_WATER, S_ICE, query, at } from './stages.js';
import { rng, fbm2, clamp, lerp } from './util.js';

const C = new THREE.Color();
// Kenney's models (kit.js), set once models.glb has loaded; null keeps everything procedural
let KIT = null;
export function useTrackKit(k) { KIT = k; }
const lin = (hex) => new THREE.Color(hex);

const PAL = {
  mountain: { grass: 0x6c7a3c, grass2: 0x8b8a4c, rock: 0x7d756c, rock2: 0x5c554e, shoulder: 0x8c8374, high: 0xdfe5ec, base: 0x4f5a34 },
  forest: { grass: 0x3d5a28, grass2: 0x5a6d2e, rock: 0x6b665e, rock2: 0x4f4a43, shoulder: 0x77684f, high: 0x3d5a28, base: 0x2d4420 },
  coast: { grass: 0x88904a, grass2: 0xa39c5c, rock: 0x8d8376, rock2: 0x6c6358, shoulder: 0x9b917d, high: 0x88904a, base: 0x6d7a48, sand: 0xd2bf92 },
  snow: { grass: 0xeef3f8, grass2: 0xdde6ef, rock: 0x585b63, rock2: 0x45474e, shoulder: 0xd3dbe6, high: 0xf4f7fb, base: 0xe6edf4 },
};

// ---------------- procedural textures ----------------
function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
function speckle(g, w, h, n, cols, r0, r1, R) {
  for (let i = 0; i < n; i++) { g.fillStyle = cols[(R() * cols.length) | 0]; const r = r0 + R() * (r1 - r0); g.fillRect(R() * w, R() * h, r, r); }
}
export function roadTexture(surf, seed) {
  const R = rng(seed);
  return canvasTex(128, 512, (g, w, h) => {
    if (surf === S_TARMAC) {
      g.fillStyle = '#45464b'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 5000, ['#3a3b40', '#505157', '#5b5c61', '#36373b', '#4a4a4f'], 1, 2.5, R);
      // patched repairs and wheel polish
      g.globalAlpha = 0.18; g.fillStyle = '#2c2d31'; g.fillRect(w * 0.18, 0, w * 0.2, h); g.fillRect(w * 0.62, 0, w * 0.2, h);
      g.globalAlpha = 0.35; g.fillStyle = '#34353a'; for (let i = 0; i < 3; i++) g.fillRect(R() * w * 0.7, R() * h, w * (0.15 + R() * 0.25), 30 + R() * 80);
      g.globalAlpha = 0.92; g.fillStyle = '#e9e6dc';
      g.fillRect(w * 0.035, 0, w * 0.035, h); g.fillRect(w * 0.93, 0, w * 0.035, h);
      g.fillStyle = '#e8c547'; for (let y = 0; y < h; y += h / 2) g.fillRect(w * 0.49, y, w * 0.025, h * 0.19);
      g.globalAlpha = 1;
    } else if (surf === S_GRAVEL) {
      g.fillStyle = '#8b7b63'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 6000, ['#7a6b55', '#9a8a70', '#a89a80', '#6c5e4b', '#857560', '#b5a68a'], 1, 3, R);
      g.globalAlpha = 0.28; g.fillStyle = '#5f523f'; g.fillRect(w * 0.18, 0, w * 0.2, h); g.fillRect(w * 0.62, 0, w * 0.2, h);
      g.globalAlpha = 0.25; g.fillStyle = '#b8aa8e'; g.fillRect(w * 0.43, 0, w * 0.14, h); g.fillRect(0, 0, w * 0.1, h); g.fillRect(w * 0.9, 0, w * 0.1, h);
      g.globalAlpha = 1; speckle(g, w, h, 500, ['#4e4538', '#c9bea6', '#625646'], 2, 4.5, R);
    } else {
      g.fillStyle = '#e4eaf1'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 3000, ['#f4f7fb', '#d5dde8', '#cbd5e2', '#ffffff'], 1, 3, R);
      g.globalAlpha = 0.45; g.fillStyle = '#b4c0d0'; g.fillRect(w * 0.2, 0, w * 0.17, h); g.fillRect(w * 0.63, 0, w * 0.17, h);
      g.globalAlpha = 0.3; g.fillStyle = '#a2afc2'; for (let y = 0; y < h; y += 6) { g.fillRect(w * 0.22 + (R() - 0.5) * 3, y, w * 0.13, 2); g.fillRect(w * 0.65 + (R() - 0.5) * 3, y, w * 0.13, 2); }
      g.globalAlpha = 1;
    }
  });
}
function detailTexture(seed) {
  const R = rng(seed);
  return canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 2600, ['#b0b0b0', '#d8d8d8', '#bcbcbc', '#e6e6e6', '#a4a4a4'], 1, 3, R);
  });
}
export function bannerTexture(text, bg = '#16243a', fg = '#ffffff', check = false) {
  return canvasTex(512, 96, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (check) { for (let x = 0; x < w; x += 16) for (let y = 0; y < 32; y += 16) { g.fillStyle = ((x + y) / 16) % 2 ? '#fff' : '#111'; g.fillRect(x, y, 16, 16); g.fillRect(x, h - 32 + y, 16, 16); } }
    else { g.fillStyle = '#f0a030'; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); }
    g.fillStyle = fg; g.font = 'italic 900 52px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, h / 2 + 2);
  }, false);
}
function chevronTexture() {
  return canvasTex(128, 64, (g, w, h) => {
    g.fillStyle = '#d42a2a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff';
    for (let k = 0; k < 2; k++) { const x = 18 + k * 50; g.beginPath(); g.moveTo(x, 8); g.lineTo(x + 28, 32); g.lineTo(x, 56); g.lineTo(x + 14, 56); g.lineTo(x + 42, 32); g.lineTo(x + 14, 8); g.closePath(); g.fill(); }
  }, false);
}
function tapeTexture() {
  return canvasTex(64, 8, (g, w, h) => { for (let x = 0; x < w; x += 16) { g.fillStyle = '#e8322f'; g.fillRect(x, 0, 8, h); g.fillStyle = '#f5f5f5'; g.fillRect(x + 8, 0, 8, h); } });
}

// ---------------- low-poly prop geometry ----------------
function colorGeo(geo, hex, hex2, k) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  const pos = geo.attributes.position, n = pos.count, col = new Float32Array(n * 3), a = lin(hex), b = lin(hex2 ?? hex);
  let y0 = Infinity, y1 = -Infinity; for (let i = 0; i < n; i++) { y0 = Math.min(y0, pos.getY(i)); y1 = Math.max(y1, pos.getY(i)); }
  for (let i = 0; i < n; i++) { const t = (pos.getY(i) - y0) / (y1 - y0 || 1); C.copy(a).lerp(b, Math.pow(t, k ?? 1)); col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}
function merge(geos) {
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  let o = 0;
  for (const g of geos) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; g.dispose(); }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}
function jitter(geo, amt, seed) {
  const R = rng(seed), pos = geo.attributes.position, map = new Map();
  for (let i = 0; i < pos.count; i++) {
    const key = `${pos.getX(i).toFixed(3)},${pos.getY(i).toFixed(3)},${pos.getZ(i).toFixed(3)}`;
    let d = map.get(key); if (!d) map.set(key, d = [(R() - 0.5) * amt, (R() - 0.5) * amt, (R() - 0.5) * amt]);
    pos.setXYZ(i, pos.getX(i) + d[0], pos.getY(i) + d[1], pos.getZ(i) + d[2]);
  }
  return geo;
}
export function treeGeos(biome) {
  const trunk = (h, r, c = 0x5a4030) => colorGeo(new THREE.CylinderGeometry(r * 0.7, r, h, 5).translate(0, h / 2, 0), c, 0x6b4c38);
  const snowy = biome === 'snow';
  const spruce = () => {
    const parts = [trunk(1.4, 0.18)];
    const g = snowy ? [0x2b4a34, 0xe8eef5] : biome === 'mountain' ? [0x263f26, 0x3e5c32] : [0x1f3a22, 0x355a2c];
    [[1.75, 2.4, 0.9], [1.3, 2.1, 2.3], [0.8, 1.9, 3.6]].forEach(([r, h, y], i) => parts.push(colorGeo(jitter(new THREE.ConeGeometry(r, h, 7, 1).translate(0, y + h / 2, 0), 0.12, 31 + i), g[0], snowy && i > 0 ? 0xdfe8f2 : g[1], snowy ? 2.5 : 1)));
    return merge(parts);
  };
  const broad = () => {
    const parts = [trunk(2.4, 0.2)];
    parts.push(colorGeo(jitter(new THREE.IcosahedronGeometry(1.9, 0).scale(1, 0.85, 1).translate(0, 3.6, 0), 0.5, 41), 0x3b5a26, 0x5f7f32));
    parts.push(colorGeo(jitter(new THREE.IcosahedronGeometry(1.2, 0).translate(0.9, 4.4, 0.4), 0.3, 42), 0x456a2a, 0x6c8a38));
    return merge(parts);
  };
  const pine = () => {
    const parts = [trunk(5.2, 0.17, 0x6b4a34)];
    parts.push(colorGeo(jitter(new THREE.IcosahedronGeometry(1.5, 0).scale(1.3, 0.55, 1.3).translate(0, 5.6, 0), 0.35, 51), 0x2a4a2a, 0x3f6233));
    parts.push(colorGeo(jitter(new THREE.IcosahedronGeometry(1.1, 0).scale(1.2, 0.5, 1.2).translate(0.5, 6.3, -0.3), 0.3, 52), 0x2f512e, 0x467038));
    return merge(parts);
  };
  const cypress = () => merge([trunk(0.8, 0.15), colorGeo(jitter(new THREE.ConeGeometry(0.85, 6.5, 6, 2).translate(0, 0.6 + 3.25, 0), 0.15, 61), 0x24402a, 0x3a5c34)]);
  const rock = () => colorGeo(jitter(new THREE.IcosahedronGeometry(1, 0), 0.45, 71), 0x6e6860, 0x8c857b);
  const types = biome === 'forest' ? [spruce(), broad(), pine()] : biome === 'coast' ? [cypress(), pine(), broad()] : biome === 'snow' ? [spruce(), spruce()] : [spruce(), pine()];
  return { trees: types, rock: rock() };
}
function personGeo() {
  const body = colorGeo(new THREE.CylinderGeometry(0.17, 0.22, 0.75, 6).translate(0, 1.12, 0), 0xffffff);
  const legs = colorGeo(new THREE.BoxGeometry(0.3, 0.78, 0.18).translate(0, 0.39, 0), 0x2a2d38);
  const head = colorGeo(new THREE.IcosahedronGeometry(0.13, 1).translate(0, 1.66, 0), 0xe0b090);
  const armL = colorGeo(new THREE.BoxGeometry(0.1, 0.5, 0.1).translate(0, 0.25, 0).rotateZ(0.5).translate(-0.18, 1.38, 0), 0xffffff);
  const armR = colorGeo(new THREE.BoxGeometry(0.1, 0.5, 0.1).translate(0, 0.25, 0).rotateZ(-0.5).translate(0.18, 1.38, 0), 0xffffff);
  // legs and head keep their colour; body and arms take the instance colour (vertex colours multiply)
  return merge([body, legs, head, armL, armR]);
}

// ---------------- the stage ----------------
/**
 * @param {object} st stage from buildStage
 * @param {{weather:string, envMap?:THREE.Texture, density:number, night:boolean}} o
 */
export function buildTrack(st, o) {
  const group = new THREE.Group(), N = st.N, loop = st.loop, pal = PAL[st.biome] || PAL.mountain;
  const disp = [];
  const own = (x) => { disp.push(x); return x; };
  const fbm = fbm2((st.spec.seed >>> 0) * 3 + 1, 4);
  const R = rng((st.spec.seed >>> 0) + 991);
  const nx = (i) => -st.tz[i], nzf = (i) => st.tx[i];
  const S = (i) => (loop ? ((i % N) + N) % N : Math.min(N - 1, Math.max(0, i)));
  const nSeg = loop ? N : N - 1; // number of quads along the road
  const Q = {};

  // ---- heights ----
  const edgeH = (i, side) => st.y[i] + st.bank[i] * (side ? st.hw[i] : -st.hw[i]);
  const relAt = (i, side, e) => {
    const a0 = (i * 2 + side) * NC; let c = 1; while (c < NC - 1 && COLS[c] < e) c++;
    const ca = c - 1, f = clamp((e - COLS[ca]) / (COLS[c] - COLS[ca]), 0, 1);
    return { rel: st.rel[a0 + ca] + (st.rel[a0 + c] - st.rel[a0 + ca]) * f, amp: st.amp[a0 + ca] + (st.amp[a0 + c] - st.amp[a0 + ca]) * f };
  };
  // the ground beyond the road: this part's profile, blended with the nearest other part of the road
  function probe(i, side, e) {
    const sg = side ? 1 : -1, D = st.hw[i] + e;
    const px = st.x[i] + nx(i) * sg * D, pz = st.z[i] + nzf(i) * sg * D;
    let owned = true, jo = -1, dmin = Infinity;
    const win = D * 1.2 / DS + 3, Rr = Math.min(2.2 * D + 6, 130);
    st.grid.near(px, pz, Rr, (j) => {
      if (!owned) return;
      const d = Math.hypot(px - st.x[j], pz - st.z[j]);
      if (d < D - 3) { owned = false; return; }
      let di = Math.abs(i - j); if (loop) di = Math.min(di, N - di);
      if (di > win && d < dmin) { dmin = d; jo = j; }
    });
    return { owned, px, pz, jo, dmin, D };
  }
  function fieldH(i, side, e, pr) {
    const { rel, amp } = relAt(i, side, e);
    let h = edgeH(i, side) + rel;
    const n = fbm(pr.px * 0.018, pr.pz * 0.018) * amp * 2.2 + fbm(pr.px * 0.07 + 9, pr.pz * 0.07) * amp * 0.5;
    if (pr.jo >= 0) {
      query(st, pr.px, pr.pz, pr.jo, Q);
      const ho = Q.h, eo = Math.max(1, Math.abs(Q.d) - Q.hw), ew = Math.max(1, e);
      const w0 = 1 / (ew ** 4), w1 = 1 / (eo ** 4);
      h = (h * w0 + ho * w1) / (w0 + w1);
    }
    return h + n;
  }

  // ---- road ribbon ----
  const roadCols = [-1, -0.5, 0, 0.5, 1];
  {
    const nv = (nSeg + 1) * roadCols.length, pos = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), nor = new Float32Array(nv * 3);
    for (let a = 0; a <= nSeg; a++) {
      const i = S(a);
      const dhs = (st.y[S(a + 1)] - st.y[S(a - 1)]) / (2 * DS);
      for (let c = 0; c < roadCols.length; c++) {
        const d = roadCols[c] * st.hw[i], k = (a * roadCols.length + c);
        pos[k * 3] = st.x[i] + nx(i) * d; pos[k * 3 + 1] = st.y[i] + st.bank[i] * d + 0.004; pos[k * 3 + 2] = st.z[i] + nzf(i) * d;
        uv[k * 2] = (roadCols[c] + 1) / 2; uv[k * 2 + 1] = (a * DS) / 8;
        let gx = -dhs * st.tx[i] - st.bank[i] * nx(i), gy = 1, gz = -dhs * st.tz[i] - st.bank[i] * nzf(i); const l = Math.hypot(gx, gy, gz);
        nor[k * 3] = gx / l; nor[k * 3 + 1] = gy / l; nor[k * 3 + 2] = gz / l;
      }
    }
    const tex = own(roadTexture(st.surf0, st.spec.seed));
    const wet = o.weather === 'rain';
    const mat = own(new THREE.MeshStandardMaterial({ map: tex, roughness: wet ? 0.32 : st.surf0 === S_SNOW ? 0.7 : 0.92, metalness: 0, envMap: o.envMap || null, envMapIntensity: wet ? 1.1 : 0.3, color: wet ? 0x9a9ca2 : 0xffffff }));
    addChunks(pos, nor, uv, null, roadCols.length, mat, true, 'road');
  }

  // ---- terrain ribbons ----
  const extent = [new Float32Array(N), new Float32Array(N)];
  const sideH = [new Float32Array(N * NC), new Float32Array(N * NC)];
  const detail = own(detailTexture(st.spec.seed + 5));
  const terrainMat = own(new THREE.MeshLambertMaterial({ vertexColors: true, map: detail }));
  for (let side = 0; side < 2; side++) {
    const nc = NC + 1, nv = (nSeg + 1) * nc;
    const pos = new Float32Array(nv * 3), col = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), nor = new Float32Array(nv * 3);
    const sg = side ? 1 : -1;
    for (let i = 0; i < N; i++) {
      let collapsed = false, eUse = 0, eLast = 0, hLast = 0;
      for (let k = 0; k < NC; k++) {
        let e = COLS[k], h;
        if (collapsed) { e = eUse; h = hLast; }
        else if (k <= 2) { h = edgeH(i, side) + relAt(i, side, e).rel; }
        else {
          let pr = probe(i, side, e);
          if (!pr.owned) {
            let lo = eLast, hi = e;
            for (let it = 0; it < 4; it++) { const mid = (lo + hi) / 2; if (probe(i, side, mid).owned) lo = mid; else hi = mid; }
            e = lo; pr = probe(i, side, e); collapsed = true;
          }
          h = fieldH(i, side, e, pr);
        }
        eUse = e; hLast = h; if (!collapsed) eLast = e;
        const D = st.hw[i] + e, v = i * nc + k;
        pos[v * 3] = st.x[i] + nx(i) * sg * D; pos[v * 3 + 1] = h; pos[v * 3 + 2] = st.z[i] + nzf(i) * sg * D;
        sideH[side][i * NC + k] = h;
      }
      extent[side][i] = eUse;
      // skirt: slope down and away so the ribbon's edge reads as a hillside, never a wall
      const v = i * nc + NC, vl = i * nc + NC - 1, Dk = st.hw[i] + eUse + 45;
      pos[v * 3] = st.x[i] + nx(i) * sg * Dk; pos[v * 3 + 1] = Math.min(pos[vl * 3 + 1], st.y[i]) - 40; pos[v * 3 + 2] = st.z[i] + nzf(i) * sg * Dk;
    }
    if (loop) for (let k = 0; k < nc; k++) { const a = (N * nc + k) * 3, b = k * 3; pos[a] = pos[b]; pos[a + 1] = pos[b + 1]; pos[a + 2] = pos[b + 2]; }
    else for (let k = 0; k < nc; k++) { const a = ((N) * nc + k) * 3; if (a + 2 < pos.length) { const b = ((N - 1) * nc + k) * 3; pos[a] = pos[b]; pos[a + 1] = pos[b + 1]; pos[a + 2] = pos[b + 2]; } }
    // normals by central differences over the strip
    const P = (a, k) => { a = loop ? ((a % N) + N) % N : clamp(a, 0, N - 1); k = clamp(k, 0, NC - 1); const v = (a * nc + k) * 3; return [pos[v], pos[v + 1], pos[v + 2]]; };
    for (let a = 0; a <= nSeg; a++) {
      const i = S(a);
      for (let k = 0; k < nc; k++) {
        const kk = Math.min(k, NC - 1);
        const A = P(i + 1, kk), B = P(i - 1, kk);
        let k1 = kk + 1, k0 = kk - 1, Cc = P(i, k1), D = P(i, k0);
        let dx = Cc[0] - D[0], dy = Cc[1] - D[1], dz = Cc[2] - D[2];
        if (dx * dx + dz * dz < 0.01) { dx = nx(i) * sg; dy = 0; dz = nzf(i) * sg; }
        const tx = A[0] - B[0], ty = A[1] - B[1], tz = A[2] - B[2];
        let qx = dy * tz - dz * ty, qy = dz * tx - dx * tz, qz = dx * ty - dy * tx;
        if (qy < 0) { qx = -qx; qy = -qy; qz = -qz; }
        const l = Math.hypot(qx, qy, qz) || 1, v = (a * nc + k) * 3;
        nor[v] = qx / l; nor[v + 1] = qy / l; nor[v + 2] = qz / l;
      }
    }
    // colours
    const cg = lin(pal.grass), cg2 = lin(pal.grass2), cr = lin(pal.rock), cr2 = lin(pal.rock2), csh = lin(pal.shoulder), chi = lin(pal.high), csand = pal.sand ? lin(pal.sand) : null;
    for (let a = 0; a <= nSeg; a++) {
      const i = S(a);
      for (let k = 0; k < nc; k++) {
        const v = a * nc + k, px = pos[v * 3], py = pos[v * 3 + 1], pz = pos[v * 3 + 2], ny = nor[v * 3 + 1];
        const nn = fbm(px * 0.05, pz * 0.05) * 0.5 + 0.5, fine = fbm(px * 0.3 + 5, pz * 0.3) * 0.5 + 0.5;
        C.copy(cg).lerp(cg2, clamp(nn * 1.3 - 0.15, 0, 1));
        const steep = clamp((0.86 - ny) * 4, 0, 1);
        C.lerp(fine > 0.5 ? cr : cr2, steep);
        if (st.biome === 'mountain' && py > st.y[i] + 26) C.lerp(chi, clamp((py - st.y[i] - 26) / 12, 0, 1) * clamp(ny * 1.4 - 0.4, 0, 1));
        if (csand && py < 2.2) C.lerp(csand, clamp((2.2 - py) / 1.6, 0, 1));
        if (k <= 1) C.copy(csh).multiplyScalar(0.9 + fine * 0.2);
        else if (k === 2) C.lerp(csh, 0.35);
        if (o.weather === 'rain') C.multiplyScalar(0.8);
        col[v * 3] = C.r; col[v * 3 + 1] = C.g; col[v * 3 + 2] = C.b;
        uv[v * 2] = px / 7; uv[v * 2 + 1] = pz / 7 + (k === nc - 1 ? (pos[(v - 1) * 3 + 1] - py) / 7 : 0);
      }
    }
    addChunks(pos, nor, uv, col, nc, terrainMat, side === 1, 'terrain');
  }

  function addChunks(pos, nor, uv, col, nc, mat, rightward, kind) {
    const CH = 64;
    for (let a0 = 0; a0 < nSeg; a0 += CH) {
      const a1 = Math.min(nSeg, a0 + CH), rows = a1 - a0 + 1, nv = rows * nc;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos.slice(a0 * nc * 3, (a1 + 1) * nc * 3), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor.slice(a0 * nc * 3, (a1 + 1) * nc * 3), 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv.slice(a0 * nc * 2, (a1 + 1) * nc * 2), 2));
      if (col) g.setAttribute('color', new THREE.BufferAttribute(col.slice(a0 * nc * 3, (a1 + 1) * nc * 3), 3));
      const idx = [];
      for (let r = 0; r < rows - 1; r++) for (let k = 0; k < nc - 1; k++) {
        const A = r * nc + k, B = (r + 1) * nc + k, Cc = r * nc + k + 1, D = (r + 1) * nc + k + 1;
        if (rightward) idx.push(A, Cc, B, B, Cc, D); else idx.push(A, B, Cc, B, D, Cc);
      }
      g.setIndex(nv > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, mat); mesh.receiveShadow = true; mesh.name = kind;
      own(g); group.add(mesh);
    }
  }
  // height and slope at a lateral offset e beyond the road edge (from the built strips)
  function groundAt(i, side, e) {
    const a = sideH[side], b = i * NC; let c = 1; while (c < NC - 1 && COLS[c] < e) c++;
    const f = clamp((e - COLS[c - 1]) / (COLS[c] - COLS[c - 1]), 0, 1);
    const h = a[b + c - 1] + (a[b + c] - a[b + c - 1]) * f, slope = Math.abs(a[b + c] - a[b + c - 1]) / (COLS[c] - COLS[c - 1]);
    return { h, slope };
  }
  const pointAt = (i, side, e) => { const sg = side ? 1 : -1, D = st.hw[i] + e; return [st.x[i] + nx(i) * sg * D, st.z[i] + nzf(i) * sg * D]; };

  // ---- base ground / sea ----
  const b = st.bounds, span = b.r * 2 + 2400;
  if (st.biome === 'coast') {
    const sea = new THREE.Mesh(own(new THREE.PlaneGeometry(span * 2, span * 2).rotateX(-Math.PI / 2)), own(new THREE.MeshStandardMaterial({ color: o.night ? 0x0d1a24 : 0x1d4a5c, roughness: 0.18, metalness: 0.1, envMap: o.envMap || null, envMapIntensity: 0.9 })));
    sea.position.set(b.cx, 0, b.cz); sea.receiveShadow = false; group.add(sea);
    const floor = new THREE.Mesh(own(new THREE.PlaneGeometry(span * 2, span * 2).rotateX(-Math.PI / 2)), own(new THREE.MeshLambertMaterial({ color: 0x3a5a52 })));
    floor.position.set(b.cx, -6, b.cz); group.add(floor);
  } else {
    const g = own(new THREE.PlaneGeometry(span * 2, span * 2, 40, 40).rotateX(-Math.PI / 2));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, fbm(p.getX(i) * 0.004, p.getZ(i) * 0.004) * 30 - 18);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, own(new THREE.MeshLambertMaterial({ color: pal.base })));
    m.position.set(b.cx, st.baseY, b.cz); m.receiveShadow = true; group.add(m);
  }

  // ---- instanced props ----
  const dens = o.density;
  const { trees: tGeos, rock: rockGeo } = KIT ? KIT.treeGeos(st.biome) : treeGeos(st.biome);
  if (!KIT) { own(rockGeo); tGeos.forEach(own); }
  const propMat = KIT ? KIT.propMat : own(new THREE.MeshLambertMaterial({ vertexColors: true }));
  const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const chunkOf = (i) => Math.floor(i / 96);
  const nChunks = chunkOf(N - 1) + 1;
  const buckets = []; // [type][chunk] = matrices
  const addInst = (type, chunk, x, y, z, s, rot, sy = 1, tint = null) => {
    const bkt = (buckets[type] ||= []); const arr = (bkt[chunk] ||= []);
    arr.push([x, y, z, s, rot, sy, tint]);
  };
  const TREE_D = { forest: 1.05, mountain: 0.5, coast: 0.3, snow: 0.8 }[st.biome] * dens;
  const ROCK_D = { forest: 0.08, mountain: 0.32, coast: 0.22, snow: 0.18 }[st.biome] * dens;
  const tintCols = st.biome === 'forest' ? [0xffffff, 0xf2ffe8, 0xe6f4d8, 0xfff0c8, 0xffd8a0] : [0xffffff, 0xeef6ee, 0xe2ecdf];
  for (let i = 0; i < N; i++) {
    for (let side = 0; side < 2; side++) {
      const lim = st.lim[i * 2 + side] - st.hw[i], ext = extent[side][i];
      const near = st.btype[i * 2 + side] === B_TREES;
      // trees
      let n = 0; const want = TREE_D * (near ? 1.3 : 1);
      while (R() < want - n) n++;
      for (let q = 0; q < n; q++) {
        const e0 = lim + 1.4, e1 = Math.min(ext - 2, 85);
        if (e1 <= e0) break;
        const e = e0 + (e1 - e0) * Math.pow(R(), 1.7);
        const g = groundAt(i, side, e);
        if (g.slope > 0.75) { if (R() < 0.5) { const [x, z] = pointAt(i, side, e); addInst('rock', chunkOf(i), x, g.h - 0.3, z, 0.6 + R() * 1.4, R() * 6.3, 0.7); } continue; }
        const [x0, z0] = pointAt(i, side, e), jl = (R() - 0.5) * DS;
        const x = x0 + st.tx[i] * jl, z = z0 + st.tz[i] * jl;
        const type = Math.floor(R() * tGeos.length);
        addInst('t' + type, chunkOf(i), x, g.h - 0.15, z, 0.75 + R() * 0.7, R() * 6.3, 0.85 + R() * 0.4, tintCols[Math.floor(R() * tintCols.length)]);
      }
      // rocks
      if (R() < ROCK_D * (st.btype[i * 2 + side] === B_ROCK ? 2.5 : 1)) {
        const e = st.btype[i * 2 + side] === B_ROCK ? lim + 0.6 + R() * 2 : lim + 1 + R() * Math.max(1, Math.min(ext, 40) - lim);
        const g = groundAt(i, side, e); const [x, z] = pointAt(i, side, e);
        addInst('rock', chunkOf(i), x, g.h - 0.25, z, 0.4 + R() * (st.btype[i * 2 + side] === B_ROCK ? 1.6 : 1), R() * 6.3, 0.75);
      }
    }
  }
  const instMeshes = [];
  for (const [type, bkt] of Object.entries(buckets)) {
    const geo = type === 'rock' ? rockGeo : tGeos[+type.slice(1)];
    for (let c = 0; c < nChunks; c++) {
      const arr = bkt[c]; if (!arr || !arr.length) continue;
      // shuffle so a lower count still spreads evenly
      for (let k = arr.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [arr[k], arr[j]] = [arr[j], arr[k]]; }
      const im = new THREE.InstancedMesh(geo, propMat, arr.length);
      arr.forEach(([x, y, z, s, rot, sy, tint], k) => {
        QT.setFromAxisAngle(UP, rot); SC.set(s, s * sy, s); V.set(x, y, z);
        if (type === 'rock') { if (KIT) { QT.setFromEuler(new THREE.Euler((rot % 1) * 0.3 - 0.15, rot, 0)); SC.set(s, s * (0.8 + (rot % 1) * 0.6), s); V.y += 0.15 * s; } else QT.setFromEuler(new THREE.Euler(rot * 0.7, rot, rot * 1.3)); }
        M4.compose(V, QT, SC); im.setMatrixAt(k, M4);
        im.setColorAt(k, C.set(tint ?? (type === 'rock' ? 0xffffff : 0xffffff)));
      });
      im.computeBoundingSphere();
      im.castShadow = true; im.receiveShadow = type === 'rock';
      im.userData.full = arr.length; im.name = type;
      group.add(im); instMeshes.push(im);
    }
  }

  // ---- barriers: guardrails, stone walls, marker posts ----
  const railMat = own(new THREE.MeshStandardMaterial({ color: 0xb9bec4, metalness: 0.6, roughness: 0.45, envMap: o.envMap || null }));
  const wallMat = own(new THREE.MeshLambertMaterial({ color: st.biome === 'coast' ? 0xa89c88 : 0x8f8a80 }));
  const posts = [], markers = [], railSegs = [];
  for (let side = 0; side < 2; side++) {
    let run = null;
    const flush = () => {
      if (!run || run.length < 3) { run = null; return; }
      const type = run.type, isRail = type === B_RAIL, h0 = isRail ? 0.42 : 0, h1 = isRail ? 0.78 : 0.75, th = isRail ? 0.05 : 0.45;
      const pos = [], nor = [], idx = [];
      for (let k = 0; k < run.length; k++) {
        const i = run[k], lim = st.lim[i * 2 + side] + (isRail ? 0.05 : 0.25), sg = side ? 1 : -1;
        const x = st.x[i] + nx(i) * sg * lim, z = st.z[i] + nzf(i) * sg * lim;
        query(st, x - nx(i) * sg * 0.3, z - nzf(i) * sg * 0.3, i, Q);
        const y = Q.h;
        const ox = nx(i) * sg * th, oz = nzf(i) * sg * th;
        // inner face, top, outer face
        pos.push(x, y + h0, z, x, y + h1, z, x + ox, y + h1, z + oz, x + ox, y + h0 - (isRail ? 0 : 0.6), z + oz);
        nor.push(-nx(i) * sg, 0.2, -nzf(i) * sg, -nx(i) * sg, 0.6, -nzf(i) * sg, 0, 1, 0, nx(i) * sg, 0, nzf(i) * sg);
        if (isRail && k % 2 === 0) posts.push([x + ox * 0.5, y, z + oz * 0.5]);
        if (isRail && KIT && k > 0) { const pp = run.pts; railSegs.push([pp[0], pp[1], pp[2], x + ox * 0.5, y, z + oz * 0.5, side]); }
        if (isRail) run.pts = [x + ox * 0.5, y, z + oz * 0.5];
        if (k > 0) { const A = (k - 1) * 4, B = k * 4; for (let f = 0; f < 3; f++) { if (side) idx.push(A + f, B + f, A + f + 1, B + f, B + f + 1, A + f + 1); else idx.push(A + f, A + f + 1, B + f, B + f, A + f + 1, B + f + 1); } }
      }
      const g = own(new THREE.BufferGeometry());
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
      g.computeVertexNormals(); g.computeBoundingSphere();
      if (!(isRail && KIT)) { const mesh = new THREE.Mesh(g, isRail ? railMat : wallMat); mesh.castShadow = !isRail; mesh.receiveShadow = true; group.add(mesh); }
      run = null;
    };
    for (let i = 0; i < N; i += 2) {
      const t = st.btype[i * 2 + side];
      if (t === B_RAIL || t === B_WALL) { if (run && run.type !== t) flush(); if (!run) { run = [i]; run.type = t; } else run.push(i); }
      else { flush(); if (i % 18 === 0 && t !== B_SNOW) { const sg = side ? 1 : -1, d = st.hw[i] + 1.2; const x = st.x[i] + nx(i) * sg * d, z = st.z[i] + nzf(i) * sg * d; query(st, x, z, i, Q); markers.push([x, Q.h, z]); } }
    }
    flush();
  }
  const postGeo = own(colorGeo(new THREE.BoxGeometry(0.12, 0.85, 0.12).translate(0, 0.42, 0), 0x8a8f96, 0xa7adb5));
  if (KIT) posts.length = 0; // the Kenney rail has its own posts
  if (railSegs.length) { // Racing Kit guardrail, one piece stretched over each 4 m segment
    const im = new THREE.InstancedMesh(KIT.props.rail, propMat, railSegs.length), ax = new THREE.Vector3(), az = new THREE.Vector3();
    railSegs.forEach(([x0, y0, z0, x1, y1, z1, side], k) => {
      ax.set(x1 - x0, y1 - y0, z1 - z0); const len = ax.length(); ax.divideScalar(len || 1);
      az.crossVectors(ax, UP).normalize(); if (side) { ax.negate(); az.negate(); } // turn the rail round, never mirror it
      M4.makeBasis(ax.multiplyScalar(len + 0.06), V.set(0, 5, 0), az.multiplyScalar(5)); M4.setPosition((x0 + x1) / 2, (y0 + y1) / 2 - 0.04, (z0 + z1) / 2);
      im.setMatrixAt(k, M4);
    });
    im.castShadow = true; im.receiveShadow = true; im.computeBoundingSphere(); group.add(im);
  }
  if (posts.length) { const im = new THREE.InstancedMesh(postGeo, propMat, posts.length); posts.forEach((p, k) => { M4.makeTranslation(p[0], p[1] - 0.05, p[2]); im.setMatrixAt(k, M4); }); im.castShadow = true; group.add(im); }
  const markGeo = own(merge([colorGeo(new THREE.BoxGeometry(0.12, 1.0, 0.12).translate(0, 0.5, 0), 0xf2f2f2), colorGeo(new THREE.BoxGeometry(0.13, 0.16, 0.13).translate(0, 0.84, 0), 0x202020)]));
  const reflectMat = own(new THREE.MeshBasicMaterial({ color: o.night ? 0xffb030 : 0xd08020 }));
  if (markers.length) {
    const im = new THREE.InstancedMesh(markGeo, propMat, markers.length), ref = new THREE.InstancedMesh(own(new THREE.BoxGeometry(0.14, 0.08, 0.14)), reflectMat, markers.length);
    markers.forEach((p, k) => { M4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(k, M4); M4.makeTranslation(p[0], p[1] + 0.84, p[2]); ref.setMatrixAt(k, M4); });
    group.add(im, ref);
  }

  // ---- chevron boards on the outside of slow corners ----
  const chev = [];
  for (const n of st.notes) {
    if (n.crest || !(n.sev === 'hairpin' || n.sev === 'square' || n.sev <= 2)) continue;
    const i0 = Math.floor(n.s / DS), i1 = Math.floor(n.s1 / DS), side = n.dir === 'right' ? 0 : 1, sg = side ? 1 : -1;
    for (let i = i0; i <= i1; i += Math.max(3, Math.round((i1 - i0) / 5))) {
      const ii = S(i), d = st.lim[ii * 2 + side] + 0.6, x = st.x[ii] + nx(ii) * sg * d, z = st.z[ii] + nzf(ii) * sg * d;
      query(st, x - nx(ii) * sg, z - nzf(ii) * sg, ii, Q);
      chev.push([x, Q.h, z, Math.atan2(-nx(ii) * sg, -nzf(ii) * sg), n.dir === 'right' ? 1 : -1]);
    }
  }
  if (chev.length) {
    const tex = own(chevronTexture());
    const board = own(new THREE.PlaneGeometry(1.4, 0.7).translate(0, 1.15, 0));
    const mat = own(new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, emissive: o.night ? 0x401010 : 0x000000 }));
    const im = new THREE.InstancedMesh(board, mat, chev.length), pole = new THREE.InstancedMesh(postGeo, propMat, chev.length);
    chev.forEach(([x, y, z, yaw, dir], k) => { QT.setFromAxisAngle(UP, yaw); SC.set(dir, 1, 1); V.set(x, y, z); M4.compose(V, QT, SC); im.setMatrixAt(k, M4); M4.makeTranslation(x, y, z); pole.setMatrixAt(k, M4); });
    group.add(im, pole);
  }

  // ---- patches: puddles, mud, ice, water splash ----
  for (const p of st.patches) {
    if (p.rain && o.weather !== 'rain') continue;
    const full = p.d1 - p.d0 > st.hw[Math.floor(p.s0 / DS)] * 1.8;
    const pos = [], idx = [], n0 = Math.floor(p.s0 / DS), n1 = Math.ceil(p.s1 / DS);
    for (let a = n0; a <= n1; a++) {
      const i = S(a), t = (a - n0) / Math.max(1, n1 - n0), taper = full ? 1 : Math.sin(Math.PI * clamp(t, 0.02, 0.98)) ** 0.5;
      const mid = (p.d0 + p.d1) / 2, half = (p.d1 - p.d0) / 2 * taper;
      for (const d of [mid - half, mid + half]) { const y = st.y[i] + st.bank[i] * d + (full ? 0.1 : 0.025); pos.push(st.x[i] + nx(i) * d, y, st.z[i] + nzf(i) * d); }
      if (a > n0) { const A = (a - n0 - 1) * 2; idx.push(A, A + 1, A + 2, A + 1, A + 3, A + 2); }
    }
    const g = own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const col = p.surf === S_WATER ? (o.night ? 0x18222e : 0x4d6170) : p.surf === S_MUD ? 0x4a3826 : 0xcfe2f0;
    const mat = own(new THREE.MeshStandardMaterial({ color: col, roughness: p.surf === S_MUD ? 0.6 : 0.06, metalness: 0, envMap: o.envMap || null, envMapIntensity: p.surf === S_MUD ? 0.2 : 1.2, transparent: true, opacity: p.surf === S_MUD ? 0.88 : full ? 0.78 : 0.82, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }));
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; group.add(m);
  }

  // ---- gantries, split boards and spectators ----
  const gantry = (s, text, check) => {
    const c = at(st, s), yaw = Math.atan2(-c.tx, -c.tz), hw = c.hw + 1.6;
    const g = new THREE.Group(); g.position.set(c.x, c.y, c.z); g.rotation.y = yaw;
    const pillar = own(new THREE.BoxGeometry(0.5, 5.4, 0.5).translate(0, 2.7, 0)), beam = own(new THREE.BoxGeometry(hw * 2 + 0.5, 1.2, 0.35));
    const pm = own(new THREE.MeshLambertMaterial({ color: 0x23272f }));
    const tex = own(bannerTexture(text, check ? '#d61f2c' : '#16243a', '#ffffff', check));
    const bm = own(new THREE.MeshLambertMaterial({ map: tex, emissive: o.night ? 0x333333 : 0x000000, emissiveMap: o.night ? tex : null }));
    const L = new THREE.Mesh(pillar, pm); L.position.x = -hw; const Rr = new THREE.Mesh(pillar, pm); Rr.position.x = hw;
    const B = new THREE.Mesh(beam, [pm, pm, pm, pm, bm, bm]); B.position.y = 5.2;
    for (const m of [L, Rr, B]) { m.castShadow = true; g.add(m); }
    group.add(g);
    return g;
  };
  gantry(st.loop ? 0 : st.startS, st.loop ? 'START · FINISH' : 'START', st.loop);
  if (!st.loop) gantry(st.finishS, 'FINISH', true);
  const signMat = own(new THREE.MeshLambertMaterial({ color: 0xf0a030 }));
  st.splits.forEach((s) => { if (st.loop && Math.abs((s % st.L)) < 1) return; const c = at(st, s); for (const sg of [-1, 1]) { const m = new THREE.Mesh(own(new THREE.BoxGeometry(0.1, 0.9, 1.2).translate(0, 1.4, 0)), signMat); m.position.set(c.x + -c.tz * sg * (c.hw + 1.4), c.y, c.z + c.tx * sg * (c.hw + 1.4)); m.rotation.y = Math.atan2(-c.tx, -c.tz); group.add(m); } });
  // spectators: by the start, the finish and the slowest corners
  const spots = [st.loop ? 20 : st.startS + 18, st.loop ? st.L - 40 : st.finishS - 25];
  const slow = st.notes.filter((n) => !n.crest && (n.sev === 'hairpin' || n.sev === 'square' || n.sev <= 2 || n.jump)).sort((a, b) => (a.minR || 99) - (b.minR || 99)).slice(0, 4);
  for (const n of slow) spots.push((n.s + n.s1) / 2);
  const people = [], groups = [];
  const jackets = [0xe8412c, 0x2f6fd6, 0xf2c230, 0x2fa36b, 0xf5f5f5, 0x8a3fc6, 0xff7a2e, 0x1d2a44, 0xd93a7a];
  for (const s0 of spots) {
    const i0 = Math.floor(s0 / DS);
    for (let side = 0; side < 2; side++) {
      const lim = st.lim[S(i0) * 2 + side] - st.hw[S(i0)], ext = extent[side][S(i0)];
      if (ext < lim + 5) continue;
      const gr = { s: s0, members: [] };
      const count = Math.round((6 + R() * 10) * Math.min(1, dens + 0.3));
      for (let q = 0; q < count; q++) {
        const i = S(i0 + Math.round((R() - 0.5) * 18)), e = lim + 2.2 + R() * 3.5, g = groundAt(i, side, e);
        if (g.slope > 0.5) continue;
        const [x, z] = pointAt(i, side, e), face = Math.atan2(-(nx(i) * (side ? 1 : -1)), -(nzf(i) * (side ? 1 : -1)));
        gr.members.push(people.length); people.push({ x, y: g.h, z, yaw: face + (R() - 0.5) * 0.8, ph: R() * 6.3, col: jackets[Math.floor(R() * jackets.length)], hop: 0 });
      }
      if (gr.members.length) groups.push(gr);
    }
  }
  if (KIT) placeKitProps();
  // Racing Kit dressing: barriers in front of the spectators, flags, a grandstand and tents
  // by the start and finish, banner towers by the gantries and cones at the hairpins
  function placeKitProps() {
    const P = {}, add = (type, x, y, z, yaw, sx = 1) => (P[type] ||= []).push([x, y, z, yaw, sx]);
    const tangentYaw = (i) => Math.atan2(-st.tz[i], st.tx[i]);
    const faceRoad = (i, side) => Math.atan2(-(nx(i) * (side ? 1 : -1)), -(nzf(i) * (side ? 1 : -1)));
    const spot = (type, i, side, e, maxSlope = 0.35, yawOff = 0) => {
      const g = groundAt(i, side, e); if (g.slope > maxSlope) return false;
      const [x, z] = pointAt(i, side, e); add(type, x, g.h - 0.1, z, faceRoad(i, side) + yawOff); return true;
    };
    for (const gr of groups) {
      const i0 = Math.floor(gr.s / DS), m0 = people[gr.members[0]];
      const side = (m0.x - st.x[S(i0)]) * nx(S(i0)) + (m0.z - st.z[S(i0)]) * nzf(S(i0)) > 0 ? 1 : 0;
      for (let d = -9; d <= 9; d++) {
        const i = S(i0 + d), e = st.lim[i * 2 + side] - st.hw[i] + 1.3, g = groundAt(i, side, e), [x, z] = pointAt(i, side, e);
        add((d & 1) ? 'barrierWhite' : 'barrierRed', x, g.h - 0.02, z, tangentYaw(i), DS / 1.25);
      }
      for (const d of [-11, 11]) { const i = S(i0 + d); spot(d < 0 ? 'flagRed' : 'flagGreen', i, side, st.lim[i * 2 + side] - st.hw[i] + 2.4, 0.6); }
    }
    spots.slice(0, 2).forEach((s0, k) => {
      const i0 = S(Math.floor(s0 / DS));
      for (let side = 0; side < 2; side++) {
        const lim = st.lim[i0 * 2 + side] - st.hw[i0], ext = extent[side][i0];
        if (ext < lim + 16) continue;
        if ((side + k) % 2 === 0) spot('grandStand', S(i0 + 12), side, lim + 10, 0.3);
        else { spot('tent', S(i0 + 8), side, lim + 7, 0.35, 0.3); spot('tentLong', S(i0 + 14), side, lim + 8, 0.35); }
      }
    });
    for (const g0 of [st.loop ? 0 : st.startS, st.loop ? null : st.finishS]) {
      if (g0 === null) continue;
      const i = S(Math.floor(g0 / DS) + 3);
      for (let side = 0; side < 2; side++) spot(side ? 'bannerGreen' : 'bannerRed', i, side, st.lim[i * 2 + side] - st.hw[i] + 2.6, 0.6);
    }
    for (const n of st.notes) {
      if (n.sev !== 'hairpin' || n.crest) continue;
      const side = n.dir === 'right' ? 1 : 0, mid = Math.floor((n.s + n.s1) / 2 / DS);
      for (const d of [-4, 0, 4]) { const i = S(mid + d), g = groundAt(i, side, 0.45), [x, z] = pointAt(i, side, 0.45); add('cone', x, g.h - 0.02, z, d); }
    }
    for (const [type, arr] of Object.entries(P)) {
      const im = new THREE.InstancedMesh(KIT.props[type], propMat, arr.length);
      arr.forEach(([x, y, z, yaw, sx], k) => { QT.setFromAxisAngle(UP, yaw); V.set(x, y, z); SC.set(sx, 1, 1); M4.compose(V, QT, SC); im.setMatrixAt(k, M4); });
      im.castShadow = true; im.receiveShadow = type !== 'cone'; im.computeBoundingSphere(); group.add(im);
    }
  }
  let crowd = null;
  if (people.length) {
    crowd = new THREE.InstancedMesh(own(personGeo()), propMat, people.length);
    people.forEach((p, k) => { crowd.setColorAt(k, C.set(p.col)); });
    crowd.castShadow = true;
    group.add(crowd);
  }
  const setCrowd = (t, carS) => {
    if (!crowd) return;
    for (const gr of groups) {
      const near = Math.abs(gr.s - carS) < 70;
      for (const k of gr.members) {
        const p = people[k], hop = near ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.22 : 0;
        QT.setFromAxisAngle(UP, p.yaw + (near ? Math.sin(t * 3 + p.ph) * 0.15 : 0)); V.set(p.x, p.y + hop, p.z); SC.set(1, 1, 1);
        M4.compose(V, QT, SC); crowd.setMatrixAt(k, M4);
      }
    }
    crowd.instanceMatrix.needsUpdate = true;
  };
  setCrowd(0, -999);

  return {
    group, instMeshes, extent,
    setDensity(f) { for (const im of instMeshes) im.count = Math.max(0, Math.round(im.userData.full * f)); },
    update(t, carS) { setCrowd(t, carS); },
    dispose() { group.removeFromParent(); for (const x of disp) x.dispose && x.dispose(); for (const im of instMeshes) im.dispose(); if (crowd) crowd.dispose(); group.traverse((m) => { if (m.isInstancedMesh) m.dispose(); }); },
  };
}

// ---------------- distant mountains ----------------
export function buildMountains(st, tint, snowLine = 0.6) {
  const g = new THREE.Group(), b = st.bounds, fbm = fbm2((st.spec.seed >>> 0) + 77, 4);
  const disp = [];
  const rings = [[b.r + 1300, 160, 520, 0.0], [b.r + 2600, 300, 900, 0.35]];
  const cPeak = new THREE.Color(tint.peak), cBase = new THREE.Color(tint.base), cHaze = new THREE.Color(tint.haze), cSnow = new THREE.Color(tint.snow), c = new THREE.Color();
  const ROWS = 6;
  for (const [rad, h0, h1, fade] of rings) {
    const seg = 160, pos = [], col = [], idx = [];
    for (let k = 0; k <= seg; k++) {
      const a = (k / seg) * Math.PI * 2, sx = Math.sin(a), cz = -Math.cos(a);
      const n = fbm(Math.cos(a) * 3 + rad * 0.001, Math.sin(a) * 3) * 0.5 + 0.5, n2 = fbm(Math.cos(a) * 9, Math.sin(a) * 9 + 4) * 0.5 + 0.5;
      const h = h0 + (h1 - h0) * Math.pow(n, 1.4) * (0.8 + n2 * 0.4), snowH = h0 + (h1 - h0) * snowLine;
      for (let j = 0; j < ROWS; j++) {
        const t = j / (ROWS - 1), y = -60 + (h + 60) * Math.pow(t, 0.85), r = rad + (1 - t) * -90 + t * 140;
        pos.push(b.cx + sx * r, st.baseY + y, b.cz + cz * r);
        c.copy(cBase).lerp(cPeak, t);
        if (y > snowH * 0.82) c.lerp(cSnow, clamp((y - snowH * 0.82) / (h * 0.12 + 1), 0, 0.9));
        c.lerp(cHaze, clamp(0.5 * (1 - t) + fade + 0.08, 0, 1));
        col.push(c.r, c.g, c.b);
        if (k > 0 && j > 0) { const A = (k - 1) * ROWS + j - 1, B = k * ROWS + j - 1; idx.push(A, B, A + 1, A + 1, B, B + 1); }
      }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx);
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, depthWrite: true });
    disp.push(geo, mat);
    const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = -1; g.add(m);
  }
  return { group: g, dispose() { g.removeFromParent(); disp.forEach((d) => d.dispose()); } };
}
void lerp; void B_SNOW; void S_GRAVEL; void S_ICE; void S_MUD;
