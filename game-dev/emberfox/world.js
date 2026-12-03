// Emberfox: sky, light, terrain, path and scenery. The sky, light, terrain and path are
// generated in code. The trees, rocks, plants, flowers and mushrooms beside the trail are
// Kenney models (nature-kit and platformer-kit, CC0, from models.glb), a different set for
// each of the four worlds, baked into vertex colours so each stays one instanced draw; if
// the models are missing, the shapes built here stand in.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const LANE = 2.2;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mod = (a, n) => ((a % n) + n) % n;

export function hash(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), u), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
}
let seed = 1234567;
export const rand = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const rr = (a, b) => a + rand() * (b - a);
export const pick = (a) => a[Math.floor(rand() * a.length)];

// ---- Curved world: every material bends away from the camera with distance.
export const bend = { value: new THREE.Vector2(0, 0.00085) };
export function bendable(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uBend = bend;
    sh.vertexShader = 'uniform vec2 uBend;\n' + sh.vertexShader.replace('#include <project_vertex>',
      THREE.ShaderChunk.project_vertex.replace('gl_Position = projectionMatrix * mvPosition;',
        'float bendD = mvPosition.z * mvPosition.z;\nmvPosition.y -= uBend.y * bendD;\nmvPosition.x += uBend.x * bendD;\ngl_Position = projectionMatrix * mvPosition;'));
  };
  return mat;
}
export const lambert = (o) => bendable(new THREE.MeshLambertMaterial({ flatShading: true, ...o }));

/** Give a geometry one flat colour (or a bottom-to-top gradient) as vertex colours. */
export function paint(geo, c0, c1) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv');
  const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
  const a = new THREE.Color(c0), b = new THREE.Color(c1 ?? c0), t = new THREE.Color();
  g.computeBoundingBox();
  const y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y || 1;
  for (let i = 0; i < n; i++) { t.lerpColors(a, b, y1 > y0 ? (p.getY(i) - y0) / (y1 - y0) : 0); col[i * 3] = t.r; col[i * 3 + 1] = t.g; col[i * 3 + 2] = t.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
export const merge = (list) => { const g = mergeGeometries(list); g.computeVertexNormals(); return g; };
export const at = (geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  return geo.applyMatrix4(m);
};

// ---- Kenney models baked to one vertex-coloured geometry (so they share mVC and instancing).
const texPixels = new Map();
function texel(tex, u, v, out) {
  let px = texPixels.get(tex);
  if (!px) { const im = tex.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); px = { d: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height }; texPixels.set(tex, px); }
  const x = clamp(Math.floor((u - Math.floor(u)) * px.w), 0, px.w - 1), y = clamp(Math.floor((v - Math.floor(v)) * px.h), 0, px.h - 1), k = (y * px.w + x) * 4;
  return out.setRGB(px.d[k] / 255, px.d[k + 1] / 255, px.d[k + 2] / 255, THREE.SRGBColorSpace);
}
/**
 * One model as a single geometry with its colours baked in, centred on x/z, standing on y = 0.
 * fit: 'h' height 1, 'max' largest side 1, 'box' every side 1 (for obstacles fitted to their hit box).
 * leaf: recolour the green parts to this world's foliage colour (keeping their light and dark);
 * tint: [r, g, b] multiplier; snow: 0..1 blend toward white; mid: centre on y too.
 */
export function bakeKit(kit, name, { fit = 'h', tint = null, snow = 0, mid = false, leaf = null, bark = 1 } = {}) {
  const out = [], c = new THREE.Color(), white = new THREE.Color(1, 1, 1), lc = leaf && new THREE.Color(leaf);
  for (const { geometry, material } of kit.parts(name)) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    const uv = g.attributes.uv, n = g.attributes.position.count, col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      if (material.map && uv) texel(material.map, uv.getX(i), uv.getY(i), c).multiply(material.color); else c.copy(material.color);
      if (lc && c.g > c.r * 1.3 && c.g >= c.b * 0.9) c.copy(lc).multiplyScalar(clamp((c.r + c.g + c.b) / 3 / 0.3, 0.75, 1.3));
      else if (bark !== 1 && c.r > c.g * 1.08 && c.g >= c.b) c.multiplyScalar(bark);
      if (tint) { c.r *= tint[0]; c.g *= tint[1]; c.b *= tint[2]; }
      if (snow) c.lerp(white, snow);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); out.push(g);
  }
  const g = mergeGeometries(out); g.computeBoundingBox();
  const b = g.boundingBox, sz = b.getSize(new THREE.Vector3());
  g.translate(-(b.min.x + b.max.x) / 2, mid ? -(b.min.y + b.max.y) / 2 : -b.min.y, -(b.min.z + b.max.z) / 2);
  if (fit === 'box') g.scale(1 / sz.x, 1 / sz.y, 1 / sz.z);
  else g.scale(...Array(3).fill(1 / (fit === 'h' ? sz.y : Math.max(sz.x, sz.y, sz.z))));
  return g;
}

// ---- Biomes: the trail passes through four worlds and loops.
const C = (h) => new THREE.Color(h);
export const BIOMES = [
  { name: 'Meadow', skyTop: C('#2F7FD6'), skyHor: C('#BFE6F7'), fog: C('#C4E6F2'), sun: C('#FFF1D0'), sunDir: new THREE.Vector3(0.5, 0.72, 0.3), sunI: 2.7, hemiSky: C('#CFE9FF'), hemiGnd: C('#7BA05A'), hemiI: 1.15,
    grassA: C('#77C653'), grassB: C('#4FA640'), hill: C('#6FB06A'), path: C('#D8B47E'), cloud: C('#FFFFFF'), foliage: ['#3F9B4B', '#58B356', '#2F8546', '#82C85C'].map(C), flowers: ['#FF6B8A', '#FFD23F', '#FFFFFF', '#B892FF'].map(C), stars: 0, glow: 0, amb: 0 },
  { name: 'Amberwood', skyTop: C('#4A4A9A'), skyHor: C('#FFAD66'), fog: C('#F4B083'), sun: C('#FFB25E'), sunDir: new THREE.Vector3(-0.42, 0.24, -0.86), sunI: 2.9, hemiSky: C('#FFC6A0'), hemiGnd: C('#7A4B32'), hemiI: 0.95,
    grassA: C('#D4A63B'), grassB: C('#B8762E'), hill: C('#C07E45'), path: C('#CB9A68'), cloud: C('#FFC9A8'), foliage: ['#E0872A', '#C9542B', '#E8B93A', '#A8432B'].map(C), flowers: ['#FFE08A', '#F25C3D', '#FFF2CC', '#D9483B'].map(C), stars: 0, glow: 0.25, amb: 1 },
  { name: 'Frostfall', skyTop: C('#5E9BD6'), skyHor: C('#EAF4FB'), fog: C('#DDEBF5'), sun: C('#FFFFFF'), sunDir: new THREE.Vector3(0.62, 0.5, -0.25), sunI: 2.3, hemiSky: C('#EAF4FF'), hemiGnd: C('#A9BFD1'), hemiI: 1.2,
    grassA: C('#F4F8FB'), grassB: C('#D9E7F0'), hill: C('#E4EDF4'), path: C('#CFDCE6'), cloud: C('#FFFFFF'), foliage: ['#EDF4F8', '#3F6F5F', '#D3E3EC', '#4E8573'].map(C), flowers: ['#BFE3FF', '#FFFFFF', '#9CC8E8', '#E8F4FF'].map(C), stars: 0, glow: 0, amb: 2 },
  { name: 'Moonwood', skyTop: C('#060B24'), skyHor: C('#2B3C86'), fog: C('#202D66'), sun: C('#B9CCFF'), sunDir: new THREE.Vector3(-0.3, 0.5, -0.8), sunI: 2.0, hemiSky: C('#6C84E0'), hemiGnd: C('#16284A'), hemiI: 1.7,
    grassA: C('#2A6B78'), grassB: C('#1F5570'), hill: C('#27477A'), path: C('#6B7CA8'), cloud: C('#3A4C92'), foliage: ['#2A8C93', '#39ACA0', '#3273AE', '#4CC4B4'].map(C), flowers: ['#7CFFD6', '#B892FF', '#5CE1FF', '#FFE08A'].map(C), stars: 1, glow: 1, amb: 3 },
];
export const BIOME_LEN = 800, BIOME_FADE = 200;
/** Which two biomes meet at distance s, and how far the blend has gone. */
export function biomeMix(s) {
  const u = Math.max(0, s) / BIOME_LEN, i = Math.floor(u), f = (u - i) * BIOME_LEN;
  return [mod(i, BIOMES.length), mod(i + 1, BIOMES.length), smooth(BIOME_LEN - BIOME_FADE, BIOME_LEN, f)];
}

// ---- Ground shape: flat trail, rolling verges, valley walls far out.
export function groundH(x, s) {
  const ax = Math.abs(x);
  if (ax < 5) return 0;
  const n1 = vnoise(x * 0.045 + 31.7, s * 0.03), n2 = vnoise(x * 0.13, s * 0.11 + 7.3);
  return smooth(5, 17, ax) * (n1 * 4.4 + n2 * 1.2 - 1.0) + smooth(24, 100, ax) * (9 + n1 * 18);
}

// The Kenney set for each world, in BIOMES order: [model key, bake options].
const MOON = [0.75, 0.9, 1.1];
export const KIT_SETS = [
  { pine: [['m_pine', { leaf: '#2F8546', bark: 0.6 }]], tree: [['m_oak', { leaf: '#58B356', bark: 0.6 }]], rock: [['m_rock', { fit: 'max', leaf: '#5FA845' }]], tuft: [['a_leafs', { fit: 'max', leaf: '#4FA640' }]], flower: [['m_flowerRed', { leaf: '#4d8a3f' }], ['m_flowerYellow', { leaf: '#4d8a3f' }]], block: ['m_block'] },
  { pine: [['a_cone', { tint: [1.25, 1.0, 0.75] }]], tree: [['a_tree', { tint: [1.25, 1.0, 0.75] }]], rock: [['a_rock', { fit: 'max', leaf: '#B8762E' }]], tuft: [['a_leafs', { fit: 'max', leaf: '#C9852B' }]], flower: [['a_mushrooms', { fit: 'max' }], ['m_flowerYellow', { leaf: '#8A6A2A' }]], block: ['a_block', { leaf: '#B8762E' }] },
  { pine: [['f_pine']], tree: [['f_tree']], rock: [['f_rocks', { fit: 'max', snow: 0.25 }]], tuft: [['f_bush', { fit: 'max', snow: 0.75 }]], flower: [['f_flower', { snow: 0.35 }]], block: ['f_block', { snow: 0.35 }] },
  { pine: [['n_pine', { leaf: '#2A7C93', tint: MOON }]], tree: [['n_tree', { leaf: '#3273AE', tint: MOON }]], rock: [['n_rock', { fit: 'max', tint: MOON }]], tuft: [['n_bush', { fit: 'max', leaf: '#39ACA0', tint: MOON }]], flower: [['n_mushrooms', { fit: 'max' }], ['n_shrooms', { fit: 'max' }]], block: ['n_block', { tint: MOON }] },
];

export function createWorld(scene, kit = null) {
  const env = {};
  const tmpA = new THREE.Color(), tmpB = new THREE.Color();

  // -- Sky dome
  const skyU = { uTop: { value: C('#2F7FD6') }, uHor: { value: C('#BFE6F7') }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: C('#fff') }, uStars: { value: 0 }, uTime: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 24, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 uTop,uHor,uSun,uSunCol; uniform float uStars,uTime; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float h = d.y;
        vec3 col = mix(uHor, uTop, pow(smoothstep(-0.02, 0.8, h), 0.6));
        col = mix(col, uHor, smoothstep(0.04, -0.2, h));
        float s = max(dot(d, normalize(uSun)), 0.0);
        col += uSunCol * (pow(s, 420.0) * 2.5 + pow(s, 28.0) * 0.32 + pow(s, 5.0) * 0.14);
        if (uStars > 0.01) { vec3 ip = floor(d * 140.0); float r = fract(sin(dot(ip, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          col += vec3(step(0.9972, r) * (0.55 + 0.45 * sin(uTime * 1.6 + r * 60.0)) * smoothstep(0.02, 0.35, h)) * uStars; }
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky);

  // -- Light
  const hemi = new THREE.HemisphereLight(0xffffff, 0x88aa66, 1);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = true;
  sun.shadow.camera.left = -17; sun.shadow.camera.right = 17; sun.shadow.camera.top = 30; sun.shadow.camera.bottom = -12;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 140; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04;
  sun.target.position.set(0, 0, -9);
  const glow = new THREE.PointLight(0xffa860, 0, 14, 1.6); // the fox's own light, used in the dark
  glow.position.set(0, 1.4, -0.5);
  scene.add(hemi, sun, sun.target, glow);
  scene.fog = new THREE.Fog(0xc4e6f2, 45, 165);

  // -- Far mountains and clouds (not bent; they sit on the horizon)
  const mGeo = new THREE.BufferGeometry();
  { const pos = [], N = 72, R = 300;
    for (let i = 0; i < N; i++) {
      const a0 = Math.PI * (0.02 + 0.96 * i / N), a1 = Math.PI * (0.02 + 0.96 * (i + 1) / N);
      const h0 = 14 + vnoise(i * 0.35, 3.1) * 46 + vnoise(i * 1.3, 9.2) * 14, h1 = 14 + vnoise((i + 1) * 0.35, 3.1) * 46 + vnoise((i + 1) * 1.3, 9.2) * 14;
      const x0 = Math.cos(a0) * R, z0 = -Math.sin(a0) * R, x1 = Math.cos(a1) * R, z1 = -Math.sin(a1) * R;
      pos.push(x0, -60, z0, x1, -60, z1, x1, h1 - 30, z1, x0, -60, z0, x1, h1 - 30, z1, x0, h0 - 30, z0);
    }
    mGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); }
  const mountains = new THREE.Mesh(mGeo, new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide }));
  mountains.frustumCulled = false; mountains.renderOrder = -9; mountains.material.depthWrite = false;
  scene.add(mountains);

  const cloudMat = new THREE.MeshLambertMaterial({ flatShading: true, fog: false });
  const clouds = [];
  for (let i = 0; i < 9; i++) {
    const parts = [];
    for (let k = 0, n = 4 + Math.floor(rand() * 3); k < n; k++) parts.push(at(new THREE.IcosahedronGeometry(rr(7, 14) * (1 - Math.abs(k - (n - 1) / 2) / n), 1), (k - (n - 1) / 2) * rr(9, 12), rr(-1, 2.5), rr(-4, 4), 0, rand() * 6, 0, 1.25, rr(0.42, 0.6), 1));
    const m = new THREE.Mesh(merge(parts), cloudMat);
    m.position.set(rr(-260, 260), rr(42, 95), rr(-330, -170));
    m.userData.v = rr(0.6, 1.6);
    m.frustumCulled = false; m.renderOrder = -8;
    clouds.push(m); scene.add(m);
  }

  // -- Terrain: a grid that slides toward the camera and is re-sampled row by row
  const NX = 47, NZ = 52, ROW = 4, BACK = 4;
  const xs = [];
  for (let i = 0; i < NX; i++) { const t = (i / (NX - 1)) * 2 - 1; xs.push(Math.sign(t) * Math.pow(Math.abs(t), 1.7) * 130); }
  const tGeo = new THREE.BufferGeometry();
  const tPos = new Float32Array(NX * (NZ + 1) * 3), tCol = new Float32Array(NX * (NZ + 1) * 3), idx = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i < NX; i++) { const k = (j * NX + i) * 3; tPos[k] = xs[i]; tPos[k + 2] = -(j - BACK) * ROW; }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i, b = a + 1, c = a + NX, d = c + 1; idx.push(a, b, c, b, d, c); }
  tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3)); tGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3)); tGeo.setIndex(idx);
  const terrain = new THREE.Mesh(tGeo, lambert({ vertexColors: true }));
  terrain.receiveShadow = true; terrain.frustumCulled = false;
  scene.add(terrain);
  let rowBase = null;
  const rowData = []; // per row: Float32Array [y, r, g, b] * NX
  function sampleRow(rowIndex) {
    const s = rowIndex * ROW, out = new Float32Array(NX * 4);
    const [bi, bj] = biomeMix(s), f = Math.max(0, s) % BIOME_LEN;
    for (let i = 0; i < NX; i++) {
      const x = xs[i];
      // ragged biome border: the blend arrives a little earlier or later across the valley
      const t = smooth(BIOME_LEN - BIOME_FADE - 40, BIOME_LEN - 60, f + (vnoise(x * 0.06, s * 0.02) - 0.5) * 100), A = BIOMES[bi], B = BIOMES[bj];
      const far = smooth(22, 90, Math.abs(x)), n = vnoise(x * 0.11 + 5, s * 0.08);
      tmpA.lerpColors(A.grassA, A.grassB, n).lerp(A.hill, far);
      tmpB.lerpColors(B.grassA, B.grassB, n).lerp(B.hill, far);
      tmpA.lerp(tmpB, t).multiplyScalar(0.9 + hash(i * 7 + 3, rowIndex) * 0.2);
      out[i * 4] = groundH(x, s) - 0.03; out[i * 4 + 1] = tmpA.r; out[i * 4 + 2] = tmpA.g; out[i * 4 + 3] = tmpA.b;
    }
    return out;
  }
  function updateTerrain(dist) {
    const rb = Math.floor(dist / ROW);
    if (rb !== rowBase) {
      if (rowBase === null || rb - rowBase > NZ || rb < rowBase) { rowData.length = 0; for (let j = 0; j <= NZ; j++) rowData.push(sampleRow(rb + j - BACK)); }
      else for (let k = rowBase; k < rb; k++) { rowData.shift(); rowData.push(sampleRow(k + 1 + NZ - BACK)); }
      rowBase = rb;
      for (let j = 0; j <= NZ; j++) { const r = rowData[j]; for (let i = 0; i < NX; i++) { const k = (j * NX + i) * 3; tPos[k + 1] = r[i * 4]; tCol[k] = r[i * 4 + 1]; tCol[k + 1] = r[i * 4 + 2]; tCol[k + 2] = r[i * 4 + 3]; } }
      tGeo.attributes.position.needsUpdate = true; tGeo.attributes.color.needsUpdate = true;
    }
    terrain.position.z = dist - rb * ROW;
  }

  // -- The trail: a textured strip with ragged edges
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512;
  { const g = cv.getContext('2d');
    g.fillStyle = '#f1ece6'; g.fillRect(0, 0, 256, 512);
    const wrap = (fn) => { for (const dy of [-512, 0, 512]) { g.save(); g.translate(0, dy); fn(); g.restore(); } };
    for (let i = 0; i < 1400; i++) { const x = rand() * 256, y = rand() * 512, r = rr(1, 4), l = Math.floor(rr(218, 255)); g.fillStyle = `rgba(${l},${l - 5},${l - 12},${rr(0.2, 0.5)})`; wrap(() => { g.beginPath(); g.ellipse(x, y, r * 1.3, r, rand() * 3, 0, 7); g.fill(); }); }
    for (const lx of [0.238, 0.5, 0.762]) { const gr = g.createLinearGradient(lx * 256 - 30, 0, lx * 256 + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(lx * 256 - 30, 0, 60, 512); }
    for (const lx of [0.369, 0.631]) { const gr = g.createLinearGradient(lx * 256 - 7, 0, lx * 256 + 7, 0); gr.addColorStop(0, 'rgba(120,96,70,0)'); gr.addColorStop(0.5, 'rgba(120,96,70,0.2)'); gr.addColorStop(1, 'rgba(120,96,70,0)'); g.fillStyle = gr; g.fillRect(lx * 256 - 7, 0, 14, 512); }
    for (let i = 0; i < 2600; i++) { const x = rand() * 256, y = rand() * 512; g.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(120,100,80,0.14)'; g.fillRect(x, y, rr(1, 2.5), rr(2, 6)); }
    for (let i = 0; i < 40; i++) { const x = rr(10, 246), y = rand() * 512, r = rr(1.2, 2.6); wrap(() => { g.fillStyle = 'rgba(150,140,128,0.5)'; g.beginPath(); g.ellipse(x, y, r * 1.2, r * 0.6, 0, 0, 7); g.fill(); }); }
    g.globalCompositeOperation = 'destination-out';
    for (let y = -10; y < 522; y += 5) for (const side of [0, 1]) { const r = rr(5, 15), x = side ? 256 - rr(0, 5) : rr(0, 5); wrap(() => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); }
  }
  const pathTex = new THREE.CanvasTexture(cv);
  pathTex.wrapT = THREE.RepeatWrapping; pathTex.colorSpace = THREE.SRGBColorSpace; pathTex.anisotropy = 4; pathTex.repeat.set(1, 208 / 18);
  const pathGeo = new THREE.PlaneGeometry(8.6, 208, 2, 52); pathGeo.rotateX(-Math.PI / 2);
  const path = new THREE.Mesh(pathGeo, bendable(new THREE.MeshLambertMaterial({ map: pathTex, transparent: true, depthWrite: false })));
  path.position.set(0, 0.02, -88); path.receiveShadow = true; path.frustumCulled = false; path.renderOrder = 1;
  scene.add(path);

  // -- Scenery, instanced and recycled ahead of the player
  const worldGroup = new THREE.Group(); scene.add(worldGroup);
  const shifters = []; // instanced meshes whose z must move on a rebase
  let base = 0;
  const dummy = new THREE.Object3D();
  const mVC = lambert({ vertexColors: true });
  function instanced(geo, count, shadow) {
    const m = new THREE.InstancedMesh(geo, mVC, count);
    m.frustumCulled = false; m.castShadow = !!shadow; m.receiveShadow = false;
    dummy.position.set(0, -999, 0); dummy.scale.setScalar(0); dummy.updateMatrix();
    for (let i = 0; i < count; i++) m.setMatrixAt(i, dummy.matrix);
    worldGroup.add(m); shifters.push(m);
    return m;
  }
  function put(m, i, x, y, s, sx, sy, sz, ry = 0, rx = 0, rz = 0) {
    dummy.position.set(x, y, -(s - base)); dummy.rotation.set(rx, ry, rz); dummy.scale.set(sx, sy, sz); dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix); m.instanceMatrix.needsUpdate = true;
  }
  function hide(m, i) { dummy.position.set(0, -999, 0); dummy.scale.setScalar(0); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); m.instanceMatrix.needsUpdate = true; }

  const cone = (r, h, y, seg = 7) => at(new THREE.ConeGeometry(r, h, seg), 0, y, 0);
  const pineG = merge([paint(cone(1.0, 1.5, 1.55), '#c9c9c9', '#ffffff'), paint(cone(0.78, 1.2, 2.35), '#d2d2d2', '#ffffff'), paint(cone(0.52, 1.0, 3.05), '#dcdcdc', '#ffffff')]);
  const leafG = merge([paint(at(new THREE.IcosahedronGeometry(1.0, 1), 0, 2.3, 0), '#bdbdbd', '#ffffff'), paint(at(new THREE.IcosahedronGeometry(0.7, 0), 0.7, 1.75, 0.2), '#c4c4c4', '#f4f4f4'), paint(at(new THREE.IcosahedronGeometry(0.66, 0), -0.62, 1.85, -0.25), '#c4c4c4', '#f4f4f4')]);
  const trunkG = paint(at(new THREE.CylinderGeometry(0.11, 0.2, 1.3, 5), 0, 0.65, 0), '#5a3d28', '#7a5536'); trunkG.computeVertexNormals();
  const rockG = paint(new THREE.DodecahedronGeometry(0.6, 0), '#7d8088', '#b9bcc2'); rockG.computeVertexNormals();
  const tuftG = merge([paint(at(new THREE.ConeGeometry(0.06, 0.5, 3), 0, 0.25, 0, 0, 0, 0.2), '#aaaaaa', '#ffffff'), paint(at(new THREE.ConeGeometry(0.06, 0.42, 3), 0.1, 0.2, 0.04, 0, 1, -0.35), '#aaaaaa', '#ffffff'), paint(at(new THREE.ConeGeometry(0.05, 0.36, 3), -0.09, 0.18, -0.03, 0.2, 2, 0.3), '#aaaaaa', '#ffffff')]);
  const flowerG = merge([paint(at(new THREE.CylinderGeometry(0.015, 0.02, 0.34, 3), 0, 0.17, 0), '#4d8a3f'), paint(at(new THREE.IcosahedronGeometry(0.1, 0), 0, 0.38, 0, 0, 0, 0, 1, 0.7, 1), '#ffffff')]);

  // flowers (and mushrooms) carry their own light after dark
  const glowU = { value: 0 };
  const mGlow = lambert({ vertexColors: true });
  { const bendCompile = mGlow.onBeforeCompile; mGlow.onBeforeCompile = (sh) => { bendCompile(sh); sh.uniforms.uGlow = glowU; sh.fragmentShader = 'uniform float uGlow;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uGlow;'); }; }
  const col = new THREE.Color();
  function foliageColor(s, list = 'foliage') {
    const [i, j, t] = biomeMix(s);
    col.copy(pick(BIOMES[rand() < t ? j : i][list]));
    return col.multiplyScalar(rr(0.85, 1.12));
  }
  const kinds = [];
  function scatter(count, span, place) {
    const items = [];
    for (let i = 0; i < count; i++) items.push({ s: -8 + (i / count) * span + rr(0, span / count) });
    kinds.push({ items, span, place });
  }
  const sideX = (near, far, pow = 1.6) => (rand() < 0.5 ? -1 : 1) * (near + Math.pow(rand(), pow) * (far - near));
  if (kit) kitScenery(); else proceduralScenery();
  /** Kenney scenery: each slot has its models per world; an item uses the world it stands in. */
  function kitScenery() {
    const bake = new Map(), geo = ([key, o]) => { const k = key + JSON.stringify(o || {}); if (!bake.has(k)) bake.set(k, bakeKit(kit, key, o)); return bake.get(k); };
    // Items keep packed slots in their model's mesh (count = highest slot in use), so a world's
    // models only draw the instances that stand in that world.
    function slot(name, count, shadow, mat) {
      const ms = KIT_SETS.map((set) => set[name].map((v) => { const m = instanced(geo(v), count, shadow); if (mat) m.material = mat; m.count = 0; m.visible = false; m.userData.free = []; return m; }));
      const cur = new Array(count).fill(null), idx = new Array(count).fill(-1);
      const release = (m, k) => { hide(m, k); const u = m.userData; u.free.push(k); while (m.count && u.free.includes(m.count - 1)) { u.free.splice(u.free.indexOf(m.count - 1), 1); m.count--; } m.visible = m.count > 0; };
      return (i, s, x, y, h, ry, sy = 1, wide = 1) => {
        const [bi, bj, t] = biomeMix(s), list = ms[rand() < t ? bj : bi], m = list[i % list.length];
        if (cur[i] !== m) { if (cur[i]) release(cur[i], idx[i]); const u = m.userData; idx[i] = u.free.length ? u.free.pop() : m.count++; cur[i] = m; m.visible = true; }
        const k = idx[i]; put(m, k, x, y, s, h * wide, h * sy, h * wide, ry); m.setColorAt(k, col.setScalar(rr(0.86, 1.08))); m.instanceColor.needsUpdate = true;
      };
    }
    const pine = slot('pine', 90, true), tree = slot('tree', 70, true), rock = slot('rock', 60, true), tuft = slot('tuft', 220, false), flower = slot('flower', 130, false, mGlow);
    scatter(90, 200, (i, s) => { const k = rr(1.1, 2.5), x = sideX(5.6 + k * 1.15, 70); pine(i, s, x, groundH(x, s) - 0.1, k * 3.4, rand() * 6, rr(0.9, 1.2)); });
    scatter(70, 200, (i, s) => { const k = rr(1.0, 2.1), x = sideX(5.6 + k * 1.75, 60); tree(i, s, x, groundH(x, s) - 0.1, k * 3.2, rand() * 6, rr(0.9, 1.15)); });
    scatter(60, 200, (i, s) => { const k = rr(0.5, 1.9), x = sideX(4.9 + k * 0.75, 40, 2.2); rock(i, s, x, groundH(x, s) - 0.05, k * 1.5, rand() * 6, rr(0.8, 1.3)); });
    scatter(220, 150, (i, s) => { const x = sideX(4.5, 22, 1.8), k = rr(0.8, 1.8); tuft(i, s, x, groundH(x, s) - 0.04, k * 0.6, rand() * 6); });
    scatter(130, 150, (i, s) => { const x = sideX(4.6, 16, 1.5), k = rr(0.9, 1.7); flower(i, s, x, groundH(x, s) - 0.03, k * 0.5, rand() * 6); });
  }
  function proceduralScenery() {
  const pines = instanced(pineG, 90, true), pineT = instanced(trunkG, 90, true);
  scatter(90, 200, (i, s) => { const k = rr(1.1, 2.5), x = sideX(5.6 + k * 1.15, 70), y = groundH(x, s) - 0.1, r = rand() * 6; put(pines, i, x, y, s, k, k * rr(0.9, 1.25), k, r); put(pineT, i, x, y, s, k, k, k, r); pines.setColorAt(i, foliageColor(s)); pines.instanceColor.needsUpdate = true; });
  const leafs = instanced(leafG, 70, true), leafT = instanced(trunkG, 70, true);
  scatter(70, 200, (i, s) => { const k = rr(1.0, 2.1), x = sideX(5.6 + k * 1.75, 60), y = groundH(x, s) - 0.1, r = rand() * 6; put(leafs, i, x, y, s, k, k * rr(0.9, 1.15), k, r); put(leafT, i, x, y, s, k * 1.1, k * 1.25, k * 1.1, r); leafs.setColorAt(i, foliageColor(s)); leafs.instanceColor.needsUpdate = true; });
  const rocks = instanced(rockG, 60, true);
  scatter(60, 200, (i, s) => { const k = rr(0.5, 1.9), x = sideX(4.9 + k * 0.75, 40, 2.2); put(rocks, i, x, groundH(x, s) + k * 0.15, s, k, k * rr(0.6, 1), k * rr(0.8, 1.2), rand() * 6, rand(), rand()); });
  const tufts = instanced(tuftG, 220, false);
  scatter(220, 150, (i, s) => { const x = sideX(4.5, 22, 1.8), k = rr(0.8, 1.8); put(tufts, i, x, groundH(x, s) - 0.04, s, k, k, k, rand() * 6); tufts.setColorAt(i, foliageColor(s).multiplyScalar(1.1)); tufts.instanceColor.needsUpdate = true; });
  const flowers = instanced(flowerG, 130, false); flowers.material = mGlow;
  scatter(130, 150, (i, s) => { const x = sideX(4.6, 16, 1.5), k = rr(0.9, 1.7); put(flowers, i, x, groundH(x, s) - 0.03, s, k, k, k, rand() * 6); flowers.setColorAt(i, foliageColor(s, 'flowers')); flowers.instanceColor.needsUpdate = true; });
  }
  // tints start white so setColorAt above has an attribute to write to
  for (const k of kinds) for (let i = 0; i < k.items.length; i++) k.place(i, k.items[i].s);

  function updateScenery(dist) {
    for (const k of kinds) for (let i = 0; i < k.items.length; i++) { const it = k.items[i]; if (it.s < dist - 14) { it.s += k.span + rr(0, 6); k.place(i, it.s); } }
    worldGroup.position.z = dist - base;
  }
  /** Keep numbers small so nothing jitters far into a run. Call before anything is placed this frame. */
  function rebase(dist) {
    if (dist - base < 400) return;
    base += 400;
    for (const m of shifters) { const a = m.instanceMatrix.array; for (let i = 14; i < a.length; i += 16) a[i] += 400; m.instanceMatrix.needsUpdate = true; }
  }

  // -- Floating specks: pollen, leaves, snow, fireflies
  const AN = 170, aPos = new Float32Array(AN * 3), aRnd = new Float32Array(AN);
  for (let i = 0; i < AN; i++) { aPos[i * 3] = rr(-20, 20); aPos[i * 3 + 1] = rr(0.2, 10); aPos[i * 3 + 2] = rr(0, 60); aRnd[i] = rand(); }
  const aGeo = new THREE.BufferGeometry(); aGeo.setAttribute('position', new THREE.BufferAttribute(aPos, 3)); aGeo.setAttribute('aRnd', new THREE.BufferAttribute(aRnd, 1));
  const ambU = { uTime: { value: 0 }, uDist: { value: 0 }, uCol: { value: C('#fff') }, uKind: { value: 0 }, uAlpha: { value: 1 }, uPx: { value: 1 } };
  const ambient = new THREE.Points(aGeo, new THREE.ShaderMaterial({
    uniforms: ambU, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime,uDist,uKind,uPx; attribute float aRnd; varying float vA;
      void main(){ vec3 p = position; float t = uTime;
        float fall = uKind < 0.5 ? -0.25 : (uKind < 1.5 ? 1.3 : (uKind < 2.5 ? 2.2 : 0.0));
        p.y = mod(p.y - t * fall * (0.6 + aRnd), 10.0) + 0.2;
        p.x += sin(t * (0.6 + aRnd) + aRnd * 40.0) * (uKind > 2.5 ? 1.6 : 0.8);
        if (uKind > 2.5) p.y = 0.5 + aRnd * 3.5 + sin(t * 0.9 + aRnd * 20.0) * 0.6;
        p.z = mod(p.z + uDist, 60.0) - 55.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float size = uKind < 0.5 ? 2.2 : (uKind < 1.5 ? 5.5 : (uKind < 2.5 ? 3.6 : 5.0));
        vA = uKind > 2.5 ? 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * (1.5 + aRnd * 2.0) + aRnd * 30.0), 3.0) : 0.55 + 0.35 * aRnd;
        gl_PointSize = size * uPx * (0.5 + aRnd) * (22.0 / max(4.0, -mv.z));
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uCol; uniform float uAlpha; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA * uAlpha; gl_FragColor = vec4(uCol, a);
        #include <colorspace_fragment>
      }`,
  }));
  ambient.frustumCulled = false; ambient.renderOrder = 5;
  scene.add(ambient);
  const AMB_COL = [C('#FFF6C9'), C('#F08A2C'), C('#FFFFFF'), C('#D8FF7A')];

  // -- Per-frame: blend the two neighbouring biomes into sky, fog and light
  const dir = new THREE.Vector3();
  env.night = 0;
  function update(dist, time, dt, camera, pxRatio) {
    const [i, j, t] = biomeMix(dist + 30), A = BIOMES[i], B = BIOMES[j];
    skyU.uTop.value.lerpColors(A.skyTop, B.skyTop, t); skyU.uHor.value.lerpColors(A.skyHor, B.skyHor, t);
    skyU.uSunCol.value.lerpColors(A.sun, B.sun, t); skyU.uStars.value = lerp(A.stars, B.stars, t); skyU.uTime.value = time;
    dir.lerpVectors(A.sunDir, B.sunDir, t).normalize(); skyU.uSun.value.copy(dir);
    scene.fog.color.lerpColors(A.fog, B.fog, t);
    sun.color.lerpColors(A.sun, B.sun, t); sun.intensity = lerp(A.sunI, B.sunI, t);
    sun.position.copy(dir).multiplyScalar(70).add(sun.target.position);
    hemi.color.lerpColors(A.hemiSky, B.hemiSky, t); hemi.groundColor.lerpColors(A.hemiGnd, B.hemiGnd, t); hemi.intensity = lerp(A.hemiI, B.hemiI, t);
    env.night = lerp(A.glow, B.glow, t); glow.intensity = env.night * 22; glowU.value = env.night * 0.9;
    path.material.color.lerpColors(A.path, B.path, t);
    mountains.material.color.lerpColors(A.hill, B.hill, t).lerp(scene.fog.color, 0.62);
    cloudMat.color.lerpColors(A.cloud, B.cloud, t); cloudMat.emissive.copy(cloudMat.color).multiplyScalar(0.5);
    for (const c of clouds) { c.position.x += c.userData.v * dt; if (c.position.x > 300) c.position.x = -300; }
    sky.position.copy(camera.position); mountains.position.set(camera.position.x * 0.9, 0, camera.position.z);
    pathTex.offset.y = (dist / 18) % 1;
    updateTerrain(dist); updateScenery(dist);
    ambU.uTime.value = time; ambU.uDist.value = dist; ambU.uPx.value = pxRatio;
    ambU.uKind.value = (t < 0.5 ? A : B).amb; ambU.uCol.value.copy(AMB_COL[ambU.uKind.value]); ambU.uAlpha.value = Math.abs(t - 0.5) * 2 > 0.999 ? 1 : Math.min(1, Math.abs(t - 0.5) * 4);
    ambient.position.set(camera.position.x * 0.5, 0, 0);
  }

  return { env, update, rebase, worldGroup, instanced, put, hide, sun, kit, glow, get base() { return base; }, biomeName: (s) => { const [i, j, t] = biomeMix(s + 30); return BIOMES[t > 0.5 ? j : i].name; } };
}
