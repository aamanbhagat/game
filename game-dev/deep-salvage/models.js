// Procedural models built from primitives in code: a geometry kit that merges painted
// parts into one mesh (with colliders and anchor points), the wreck designs, the boat,
// the diver, the valuables, plants and creatures. Some features also place Kenney
// models (Pirate Kit, Watercraft Pack; CC0) by name: the kit records where, and the
// code-made parts they replace are kept as `alt` geometry, drawn only if models.glb
// does not load. Colliders always match the Kenney models.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, noise2, TAU } from './util.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(), _v = new THREE.Vector3();

function prep(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  g.clearGroups();
  return g;
}
/** Vertex colours, varied a little per triangle for a hand-painted, weathered look. */
function paint(g, hex, jit = 0.08, plank = 0) {
  const n = g.attributes.position.count, a = new Float32Array(n * 3), p = g.attributes.position;
  _c.set(hex);
  for (let i = 0; i < n; i += 3) {
    const h = Math.sin(p.getX(i) * 12.9898 + p.getY(i) * 78.233 + p.getZ(i) * 37.719) * 43758.5453;
    let f = 1 + ((h - Math.floor(h)) - 0.5) * 2 * jit;
    for (let k = 0; k < 3 && i + k < n; k++) {
      let r = _c.r * f, gg = _c.g * f, b = _c.b * f;
      if (plank) { const y = p.getY(i + k), z = p.getZ(i + k), band = Math.floor(y / plank + Math.floor(z / 3.1) * 0.5), st = band % 2 ? 0.8 : 1.06, moss = Math.max(0, 1 - y / 1.8) * 0.55; r *= st * (1 - moss * 0.45); gg *= st * (1 + moss * 0.2); b *= st * (1 - moss * 0.3); }
      a[(i + k) * 3] = r; a[(i + k) * 3 + 1] = gg; a[(i + k) * 3 + 2] = b;
    }
  }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const qOf = (r) => new THREE.Quaternion().setFromEuler(_e.set(r[0], r[1], r[2]));

/** Collects painted parts in local space, colliders and anchors; can transform a block of them. */
export class Kit {
  constructor() { this.g = []; this.alt = []; this.toAlt = false; this.models = []; this.col = []; this.items = []; this.eels = []; this.pockets = []; }
  mark() { return { g: this.g.length, a: this.alt.length, m: this.models.length, c: this.col.length, i: this.items.length, e: this.eels.length, p: this.pockets.length }; }
  add(geo, hex, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], jit = 0.08, plank = 0) {
    const g = prep(geo); _m.compose(_p.set(p[0], p[1], p[2]), qOf(r), _s.set(s[0], s[1], s[2])); g.applyMatrix4(_m); paint(g, hex, jit, plank); (this.toAlt ? this.alt : this.g).push(g); return this;
  }
  /** A Kenney model by name, standing on its base at p (scale s: a number or [x, y, z]). */
  model(name, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    const sc = Array.isArray(s) ? s : [s, s, s];
    this.models.push({ name, m: new THREE.Matrix4().compose(new THREE.Vector3(...p), qOf(r), new THREE.Vector3(...sc)) }); return this;
  }
  /** Code-made stand-ins for the Kenney models: built inside fn, drawn only without models.glb. */
  fallback(fn) { const was = this.toAlt; this.toAlt = true; fn(); this.toAlt = was; return this; }
  box(w, h, d, hex, p, r = [0, 0, 0], col = true, jit) {
    this.add(new THREE.BoxGeometry(w, h, d), hex, p, r, [1, 1, 1], jit);
    if (col) this.col.push({ t: 2, c: new THREE.Vector3(...p), h: new THREE.Vector3(w / 2, h / 2, d / 2), q: qOf(r) });
    return this;
  }
  cyl(rt, rb, h, seg, hex, p, r = [0, 0, 0], col = true, jit) {
    this.add(new THREE.CylinderGeometry(rt, rb, h, seg), hex, p, r, [1, 1, 1], jit);
    if (col) { const ax = new THREE.Vector3(0, h / 2, 0).applyQuaternion(qOf(r)), c = new THREE.Vector3(...p); this.col.push({ t: 1, a: c.clone().sub(ax), b: c.clone().add(ax), r: Math.max(rt, rb) }); }
    return this;
  }
  ball(rad, hex, p, s = [1, 1, 1], col = true, detail = 1, r = [0, 0, 0]) {
    this.add(new THREE.IcosahedronGeometry(rad, detail), hex, p, r, s);
    if (col) this.col.push({ t: 0, c: new THREE.Vector3(...p), r: rad * Math.min(s[0], s[1], s[2]) });
    return this;
  }
  item(kind, p, extra) { this.items.push({ kind, p: new THREE.Vector3(...p), ...extra }); return this; }
  eel(p, dir) { this.eels.push({ p: new THREE.Vector3(...p), d: new THREE.Vector3(...dir).normalize() }); return this; }
  pocket(p, r) { this.pockets.push({ p: new THREE.Vector3(...p), r }); return this; }
  /** Apply a matrix to everything added since `mk`. */
  transform(mk, M) {
    const q = new THREE.Quaternion(); M.decompose(_v, q, _s);
    for (let i = mk.g; i < this.g.length; i++) this.g[i].applyMatrix4(M);
    for (let i = mk.a; i < this.alt.length; i++) this.alt[i].applyMatrix4(M);
    for (let i = mk.m; i < this.models.length; i++) this.models[i].m.premultiply(M);
    for (let i = mk.c; i < this.col.length; i++) {
      const c = this.col[i];
      if (c.t === 0) c.c.applyMatrix4(M);
      else if (c.t === 1) { c.a.applyMatrix4(M); c.b.applyMatrix4(M); }
      else { c.c.applyMatrix4(M); c.q.premultiply(q); }
    }
    for (let i = mk.i; i < this.items.length; i++) this.items[i].p.applyMatrix4(M);
    for (let i = mk.e; i < this.eels.length; i++) { this.eels[i].p.applyMatrix4(M); this.eels[i].d.applyQuaternion(q); }
    for (let i = mk.p; i < this.pockets.length; i++) this.pockets[i].p.applyMatrix4(M);
  }
  /** Merge the parts into one geometry; withAlt adds the stand-ins for missing models. */
  build(withAlt = false) {
    const parts = withAlt ? [...this.g, ...this.alt] : this.g;
    for (const g of withAlt ? [] : this.alt) g.dispose();
    this.g = []; this.alt = [];
    if (!parts.length) return null;
    const geo = mergeGeometries(parts); for (const g of parts) g.dispose(); geo.computeBoundingSphere(); return geo;
  }
}

/** A lofted wooden hull: pointed bow, square stern, an optional breach torn in one side. */
function hullGeo(L, B, D, o = {}) {
  const ST = o.st || 16, RG = o.rg || 8, pos = [], idx = [];
  const half = (u) => (u < 0.62 ? 0.8 + 0.2 * Math.sin((u / 0.62) * Math.PI / 2) : Math.pow(Math.cos(((u - 0.62) / 0.38) * Math.PI / 2), 0.75)) * B / 2;
  const sheer = (u) => D + 0.5 * Math.pow(2 * u - 1, 2) * D * 0.35;
  const keel = (u) => (u > 0.8 ? (u - 0.8) * D * 1.6 : u < 0.06 ? (0.06 - u) * D * 2 : 0);
  for (let i = 0; i <= ST; i++) {
    const u = i / ST, z = -L / 2 + u * L, b = Math.max(half(u), 0.04), top = sheer(u), bot = keel(u);
    for (let j = 0; j <= RG; j++) { const ph = -Math.PI / 2 + (Math.PI * j) / RG; pos.push(b * Math.sin(ph), top - (top - bot) * Math.pow(Math.cos(ph), 0.65), z); }
  }
  const at = (i, j) => i * (RG + 1) + j, br = o.breach;
  for (let i = 0; i < ST; i++) for (let j = 0; j < RG; j++) {
    if (br && i >= br[0] && i < br[1] && j >= br[2] && j < br[3] && ((i * 7 + j * 3) % 5 !== 0)) continue;
    idx.push(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j), at(i + 1, j + 1), at(i, j + 1));
  }
  // transom at the stern
  const c0 = pos.length / 3; pos.push(0, sheer(0) * 0.7, -L / 2);
  for (let j = 0; j < RG; j++) idx.push(c0, at(0, j + 1), at(0, j));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return { geo: g, half, sheer };
}
function deckGeo(L, half, sheer, drop = 0.25, ST = 16) {
  const pos = [], idx = [];
  for (let i = 0; i <= ST; i++) { const u = i / ST, z = -L / 2 + u * L, b = Math.max(half(u) - 0.05, 0.02), y = sheer(u) - drop; pos.push(-b, y, z, b, y, z); }
  for (let i = 0; i < ST; i++) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** A torn sail: a cloth sheet with holes and ragged edges (drawn with its own swaying material). */
export function sailGeo(w, h, seed) {
  const r = rng(seed), NX = 10, NY = 12, pos = [], idx = [];
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
    const u = i / NX, v = j / NY, rag = (j === 0 || i === 0 || i === NX) ? (r() - 0.5) * 0.25 : 0;
    pos.push((u - 0.5) * w * (1 - v * 0.15) + rag, -v * h + (j === NY ? -r() * h * 0.2 : 0), Math.sin(u * Math.PI) * 0.6 * (1 - v * 0.5));
  }
  const holes = [[r(), 0.3 + r() * 0.5, 0.18 + r() * 0.12], [r(), r(), 0.12 + r() * 0.1], [0.5 + (r() - 0.5) * 0.6, 0.85, 0.25]];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const u = (i + 0.5) / NX, v = (j + 0.5) / NY;
    if (holes.some(([hx, hy, hr]) => Math.hypot(u - hx, (v - hy) * 1.2) < hr + r() * 0.05)) continue;
    if (j === NY - 1 && r() < 0.4) continue;
    const a = j * (NX + 1) + i; idx.push(a, a + NX + 1, a + 1, a + 1, a + NX + 1, a + NX + 2);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// ------------------------------------------------------------------ wrecks
/** The sailing ship: Kenney's Pirate Kit wreck (two broken masts, a holed hull) at 1.9×,
 * with our torn sails on its yards. Local: keel at y=0, bow +z. The code-made hull with a
 * torn breach and exposed ribs is the fallback. */
export const SHIP_S = 1.9;
export function buildShip(k, seed) {
  const S = SHIP_S, L = 22, B = 6.4, D = 4.2;
  k.fallback(() => {
    const c0 = k.col.length;
    const h = hullGeo(L, B, D, { breach: [5, 9, 1, 4] });
    k.add(h.geo, 0x6a4428, [0, 0, 0], [0, 0, 0], [1, 1, 1], 0.12, 0.42);
    k.add(deckGeo(L, h.half, h.sheer), 0x7a5a3a, [0, 0, 0], [0, 0, 0], [1, 1, 1], 0.18);
    for (let i = 0; i < 4; i++) { const z = -L / 2 + (5.5 + i) * (L / 16); k.add(new THREE.TorusGeometry(2.9, 0.12, 4, 10, Math.PI), 0x4a2e1c, [0, 2.4, z], [0, 0, Math.PI], [0.98, 0.85, 1], 0.1); }
    k.box(5.0, 1.7, 5.2, 0x6a4a30, [0, h.sheer(0.12) + 0.6, -7.6]);
    k.box(4.4, 1.1, 3.4, 0x6a4a30, [0, h.sheer(0.85) + 0.2, 7.6]);
    k.cyl(0.24, 0.3, 9.5, 7, 0x4a3220, [0, 4 + 4.75, 1.3]);
    k.cyl(0.08, 0.1, 7, 5, 0x4a3220, [0, 14.6, 1.5], [0, 0, Math.PI / 2 - 0.18], false);
    k.cyl(0.18, 0.25, 7, 7, 0x4a3220, [0, 4 + 3.5, 5.6]);
    k.col.length = c0;
  });
  k.model('ship-wreck', [0, 0, 0], [0, 0, 0], S);
  // colliders fitted to the Kenney hull: the hull to the main deck (narrower at the bow),
  // the stern castle, and the two masts
  k.col.push({ t: 2, c: new THREE.Vector3(0, 1.05 * S, -1.6 * S), h: new THREE.Vector3(2.3 * S, 1.05 * S, 3.6 * S), q: new THREE.Quaternion() });
  k.col.push({ t: 2, c: new THREE.Vector3(0, 1.05 * S, 3.0 * S), h: new THREE.Vector3(1.5 * S, 1.05 * S, 1.0 * S), q: new THREE.Quaternion() });
  k.col.push({ t: 2, c: new THREE.Vector3(0, 3.25 * S, -3.7 * S), h: new THREE.Vector3(2.2 * S, 1.15 * S, 1.6 * S), q: new THREE.Quaternion() });
  k.col.push({ t: 1, a: new THREE.Vector3(0, 2.1 * S, 0.68 * S), b: new THREE.Vector3(0, 9.9 * S, 0.68 * S), r: 0.3 });
  k.col.push({ t: 1, a: new THREE.Vector3(0, 2.1 * S, 2.97 * S), b: new THREE.Vector3(0, 6.6 * S, 2.97 * S), r: 0.28 });
  // a cannon and a barrel left on deck
  k.model('cannon', [1.3 * S, 2.1 * S, -1.2 * S], [0, 1.5, 0], 0.9);
  k.model('barrel', [-1.4 * S, 2.1 * S, 1.6 * S], [0, 0.4, 0], 0.6);
  k.col.push({ t: 0, c: new THREE.Vector3(-1.4 * S, 2.1 * S + 0.4, 1.6 * S), r: 0.45 });
  // valuables and an eel hole low on the port side
  k.item('bell', [0.6, 2.2 * S, 3.4 * S]);
  k.item('chest', [-0.9 * S, 2.1 * S, -0.9 * S]);
  k.item('compass', [0.5 * S, 4.4 * S, -4.2 * S]);
  k.item('coins', [1.4 * S, 2.1 * S, 1.6 * S]);
  k.item('coins', [-3.0 * S, 0.3, 2.2 * S]);
  k.eel([-2.35 * S, 1.0 * S, -1.2 * S], [-1, 0, 0]);
  return { L, B, D, sail: [[0, 7.75 * S, 0.78 * S + 0.25, 7.4, 6.2], [0, 6.2 * S, 2.97 * S + 0.25, 3.6, 3.4]] };
}
/** Debris next to the ship: a fallen mast, two cannons, a barrel and a crate. World-space at `p`. */
export function buildShipDebris(k, at, r) {
  const [x, y, z] = at, yaw = r() * 3;
  k.fallback(() => {
    const c0 = k.col.length;
    k.cyl(0.16, 0.2, 6.5, 7, 0x45301e, [x, y + 0.2, z], [Math.PI / 2, yaw, 0.1]);
    k.cyl(0.18, 0.26, 2.2, 8, 0x2a2d2e, [x + 3, y + 0.25, z - 2], [Math.PI / 2, 0, 0.4]);
    k.cyl(0.18, 0.26, 2.2, 8, 0x2a2d2e, [x - 2, y + 0.25, z + 3], [Math.PI / 2, 0, 1.6]);
    k.cyl(0.4, 0.4, 1, 8, 0x5a3c22, [x + 1.5, y + 0.4, z + 1.5], [0.2, 0, Math.PI / 2]);
    k.col.length = c0;
  });
  // the mast lies along its yaw with its yards flat on the seabed
  const MS = 1.15, dir = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  k.models.push({ name: 'mast', m: new THREE.Matrix4().compose(new THREE.Vector3(x - dir.x * 4.5, y + 0.15, z - dir.z * 4.5), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, yaw, 0, 'YXZ')), new THREE.Vector3(MS, MS, MS)) });
  k.col.push({ t: 1, a: new THREE.Vector3(x - dir.x * 4.5, y + 0.2, z - dir.z * 4.5), b: new THREE.Vector3(x + dir.x * 4.4, y + 0.2, z + dir.z * 4.4), r: 0.3 });
  k.model('cannon', [x + 3, y - 0.05, z - 2], [0.08, 0.7, -0.15], 1.1);
  k.model('cannon', [x - 2.2, y - 0.1, z + 3], [-0.1, 2.4, 0.25], 1.1);
  k.model('barrel', [x + 1.5, y + 0.45, z + 1.5], [0.2, 0.5, Math.PI / 2], 0.7);
  k.model('crate', [x - 0.8, y - 0.05, z - 2.6], [0, 0.9, 0.06], 1.1);
  for (const [cx, cz, rr] of [[x + 3, z - 2, 0.75], [x - 2.2, z + 3, 0.75], [x + 1.5, z + 1.5, 0.5], [x - 0.8, z - 2.6, 0.6]]) k.col.push({ t: 0, c: new THREE.Vector3(cx, y + rr * 0.8, cz), r: rr });
}

/** The steel freighter, broken in two. Bow half: z from 0 forward. Local keel y=0. */
export function buildFreighterBow(k, seed) {
  const r = rng(seed), S = new THREE.Shape();
  S.moveTo(-4.6, 0); S.lineTo(-4.6, -14); S.lineTo(-3, -19); S.lineTo(0, -21.5); S.lineTo(3, -19); S.lineTo(4.6, -14); S.lineTo(4.6, 0); S.lineTo(-4.6, 0);
  const ex = (d) => new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: false, curveSegments: 1 });
  k.add(ex(3.2), 0x6a2a1c, [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], 0.2);
  k.add(ex(3.8), 0x2c3a44, [0, 3.2, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], 0.16);
  k.col.push({ t: 2, c: new THREE.Vector3(0, 3.5, 7.5), h: new THREE.Vector3(4.6, 3.5, 7.5), q: new THREE.Quaternion() });
  k.col.push({ t: 2, c: new THREE.Vector3(0, 3.5, 17), h: new THREE.Vector3(2.6, 3.5, 3.5), q: new THREE.Quaternion() });
  // jagged break at z=0
  for (let i = 0; i < 6; i++) k.box(1.4 + r() * 1.2, 0.8 + r() * 2.5, 0.4, i % 2 ? 0x2c3a44 : 0x6a2a1c, [-4 + i * 1.6, 0.5 + r() * 5.5, -0.1 - r() * 0.6], [r() * 0.4, 0, r() * 0.5], false);
  // containers, hatch, forecastle, kingpost and crane
  const CC = [0xa8432e, 0x2f62a5, 0xc0842a, 0x3d8455, 0x8a8f94];
  for (let row = 0; row < 2; row++) for (let c = 0; c < 2; c++) {
    if (r() < 0.25) continue;
    cargo(k, CC[(row * 2 + c + seed) % 5], [-1.4 + c * 2.8, 7, 3.5 + row * 6.3], [0, (r() - 0.5) * 0.15, 0]);
  }
  k.box(7, 0.6, 3.6, 0x3a4248, [0, 7.3, 15.5]);
  k.box(5.5, 1.6, 3, 0x2c3a44, [0, 7.8, 18.6]);
  k.cyl(0.25, 0.3, 7, 8, 0x8a5a2a, [0, 10.5, 13], [0, 0, 0]);
  k.cyl(0.14, 0.14, 8, 6, 0x8a5a2a, [2.2, 12, 10.5], [0.9, 0, -0.3], false);
  k.item('chest', [3.2, 7.2, 11.2]);
  k.item('gem', [-3.5, 7.1, 12.8]);
  k.eel([4.62, 2.2, 9], [1, 0, 0]);
  return {};
}
export function buildFreighterStern(k, seed) {
  const r = rng(seed + 3);
  k.box(9.2, 3.2, 20, 0x6a2a1c, [0, 1.6, -10], [0, 0, 0], false, 0.2);
  k.box(9.2, 3.8, 20, 0x2c3a44, [0, 5.1, -10], [0, 0, 0], false, 0.16);
  k.col.push({ t: 2, c: new THREE.Vector3(0, 3.5, -10), h: new THREE.Vector3(4.6, 3.5, 10), q: new THREE.Quaternion() });
  k.box(7, 0.6, 0.4, 0x2c3a44, [0, 6.6, -0.1], [0.3, 0, 0], false);
  // superstructure: three decks of cabins and a bridge with a window strip, funnel
  for (let i = 0; i < 3; i++) { const w = 8 - i * 0.8; k.box(w, 2.4, 6 - i * 0.6, i === 2 ? 0xc9c4b4 : 0xb9b3a2, [0, 8.2 + i * 2.4, -15]); k.box(w + 0.02, 0.6, 0.12, 0x0c1418, [0, 8.5 + i * 2.4, -11.9 + i * 0.3], [0, 0, 0], false); }
  k.box(9.6, 0.25, 2.2, 0xb9b3a2, [0, 14, -13.4], [0, 0, 0], false);
  k.cyl(1.1, 1.3, 4.5, 10, 0x2a2a2a, [0, 15.4, -17.5], [-0.12, 0, 0]);
  k.box(2.3, 0.3, 2.4, 0xb84a30, [0, 17.5, -17.8], [-0.12, 0, 0], false);
  k.box(1.6, 1, 4.5, 0xd6703a, [5.3, 10.5, -14], [0, 0, 0.3], false);
  // propeller and rudder under the stern
  k.cyl(0.5, 0.6, 1.4, 8, 0x8a6a3a, [0, 1.8, -20.6], [Math.PI / 2, 0, 0], false);
  for (let i = 0; i < 4; i++) k.box(0.5, 2.2, 0.15, 0x9a7a40, [0, 1.8, -21.1], [0.2, 0, (i * Math.PI) / 2 + 0.3], false);
  k.box(0.3, 3, 1.8, 0x3a2a24, [0, 2.2, -22.4]);
  for (let i = 0; i < 2; i++) cargo(k, [0x2f62a5, 0xc0842a][i], [-1.4 + i * 2.8, 7, -5.5], [0, (r() - 0.5) * 0.2, 0]);
  k.item('compass', [0, 13.65, -13.6]);
  k.item('bell', [-2.6, 9.6, -12.2]);
  k.item('coins', [1.5, 7.1, -2.2]);
  return {};
}
/** A shipping container (Kenney Watercraft Pack, stretched to 2.5 × 2.5 × 6 m), local base y=0. */
const CARGO = { 0xa8432e: 'cargo-container-a', 0x2f62a5: 'cargo-container-b', 0x3d8455: 'cargo-container-c', 0xc0842a: 'cargo-container-a', 0x8a8f94: 'cargo-container-b' };
function cargo(k, hex, p, r = [0, 0, 0], col = true) {
  k.fallback(() => { const c0 = k.col.length; k.box(2.5, 2.5, 6, hex, [p[0], p[1] + 1.25, p[2]], r, false, 0.12); k.col.length = c0; });
  k.model(CARGO[hex] || 'cargo-container-a', p, r, [2.5 / 1.38, 2.5 / 1.1, 6 / 2.76]);
  if (col) k.col.push({ t: 2, c: new THREE.Vector3(p[0], p[1] + 1.25, p[2]), h: new THREE.Vector3(1.25, 1.25, 3), q: qOf(r) });
}
/** A loose shipping container fallen to the seabed (local base y=0), doors ajar. */
export function buildContainer(k, hex, open) {
  cargo(k, hex, [0, 0, 0]);
  if (open) { k.box(0.08, 2.3, 1.2, hex, [-1.0, 1.25, 3.6], [0, -1.1, 0], false); k.box(1.9, 1.9, 0.05, 0x0a0e10, [0, 1.25, 3.02], [0, 0, 0], false); }
}

/** The sunken airplane: a twin-engine prop plane missing one wing. Local belly y=0, nose +z. */
export function buildPlane(k, seed) {
  const R = 1.3;
  k.cyl(R, R, 11, 12, 0xc4bfa8, [0, R, 0], [Math.PI / 2, 0, 0], true, 0.1);
  k.cyl(0.55, R, 3, 12, 0xc4bfa8, [0, R, 7], [Math.PI / 2, 0, 0], false, 0.1);
  k.ball(0.56, 0x3a3f40, [0, R, 8.5], [1, 1, 0.8], false);
  k.cyl(R, 0.35, 6, 12, 0xc4bfa8, [0, R + 0.35, -8.5], [Math.PI / 2, 0, 0], false, 0.1);
  k.col.push({ t: 1, a: new THREE.Vector3(0, R, -10.5), b: new THREE.Vector3(0, R, 8), r: R });
  k.box(2.64, 0.35, 11.2, 0x2f6f73, [0, R, 0], [0, 0, 0], false);
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) k.box(0.1, 0.4, 0.55, 0x0d1416, [sx * 1.27, R + 0.45, -4 + i * 1.4], [0, 0, 0], false);
  k.box(1.8, 0.5, 0.9, 0x0d1416, [0, R + 0.95, 6.3], [0.5, 0, 0], false);
  // right wing intact with an engine, left wing stub
  k.box(10, 0.35, 3.2, 0xb9b49c, [5.6, 0.6, 1.2], [0, 0, 0.05], true);
  k.box(1.5, 0.35, 2.8, 0xb9b49c, [-1.9, 0.6, 1.2], [0, 0, -0.1], false);
  k.cyl(0.7, 0.6, 3.4, 10, 0x8c9496, [4.6, 0.9, 2.2], [Math.PI / 2, 0, 0]);
  k.cyl(0.2, 0.3, 0.5, 8, 0x3a3a3a, [4.6, 0.9, 4.1], [Math.PI / 2, 0, 0], false);
  for (let i = 0; i < 3; i++) k.box(0.28, 1.5, 0.08, 0x2a2a2a, [4.6, 0.9, 4.25], [0.15, 0, (i * TAU) / 3 + 0.4], false);
  // tail: fin and stabiliser
  k.box(0.3, 2.8, 2.4, 0xc4bfa8, [0, R + 2, -10.4], [-0.35, 0, 0]);
  k.box(6.2, 0.22, 1.7, 0xb9b49c, [0, R + 0.5, -10.6], [0, 0, 0.04], false);
  k.box(0.32, 0.9, 1.2, 0x2f6f73, [0, R + 3, -11], [-0.35, 0, 0], false);
  k.item('compass', [0, R + 0.1, 5.2]);
  k.item('chest', [0, R - 0.55, -3.0]);
  k.item('coins', [7.5, 0.95, 1.5]);
  k.eel([-1.28, R * 0.8, -6], [-1, 0, 0]);
  return {};
}
export function buildWingDebris(k, at) {
  const [x, y, z] = at;
  k.box(8, 0.35, 3, 0xb9b49c, [x, y + 0.35, z], [0.12, 0.7, 0.18], true);
  k.cyl(0.7, 0.6, 3.2, 10, 0x8c9496, [x + 1.2, y + 0.8, z + 0.4], [Math.PI / 2, 0.7, 0.3]);
}

/** Drowned ruins: a stepped terrace, a ring of columns (some fallen), a gate and a great stone face. Local base y=0. */
export function buildRuins(k, seed) {
  const r = rng(seed), ST = 0x8b8674, MS = 0x6e7a5e;
  k.box(16, 1.2, 16, ST, [0, 0.4, 0]); k.box(12, 1, 12, 0x948f7c, [0, 1.5, 0]); k.box(8, 0.8, 8, ST, [0, 2.4, 0]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU, x = Math.cos(a) * 7, z = Math.sin(a) * 7, h = r() < 0.35 ? 1.5 + r() * 2 : 5.5;
    if (i === 3) { k.cyl(0.55, 0.55, 5.2, 9, ST, [x + 2.6, 1.6, z + 1.2], [Math.PI / 2, a, 0]); continue; }
    k.cyl(0.55, 0.6, h, 9, i % 3 ? ST : MS, [x, 1 + h / 2, z]);
    k.box(1.6, 0.5, 1.6, 0x9a9584, [x, 1 + h + 0.25, z], [0, a, 0], false);
    if (h > 5 && i % 2 === 0) k.box(4.6, 0.6, 1.2, 0x9a9584, [Math.cos(a + 0.4) * 7.2, 1 + h + 0.8, Math.sin(a + 0.4) * 7.2], [0, -a - 0.4 + Math.PI / 2, 0], false);
  }
  // great face on the top terrace
  k.ball(2.2, 0x8f8a76, [0, 4.9, -1.2], [1, 1.25, 0.95], true, 1);
  k.box(0.7, 1.4, 0.8, 0x8a8572, [0, 5.0, 0.9], [0.25, 0, 0], false);
  k.box(2.8, 0.4, 0.7, 0x7d7866, [0, 6.0, 0.65], [0, 0, 0], false);
  for (const sx of [-1, 1]) k.box(0.7, 0.3, 0.2, 0x121614, [sx * 0.8, 5.6, 0.92], [0, 0, 0], false);
  k.box(1.6, 0.25, 0.4, 0x2a2420, [0, 4.0, 0.9], [0, 0, 0], false);
  // gate on the far side
  k.box(1.2, 5, 1.2, ST, [-2.2, 3.5, 7.8]); k.box(1.2, 5, 1.2, ST, [2.2, 3.5, 7.8]); k.box(6, 1, 1.4, 0x948f7c, [0, 6.4, 7.8]);
  k.item('idol', [0, 2.85, 2.2]);
  k.item('amphora', [5.2, 2.0, -4.5]);
  k.item('amphora', [-5.6, 1.0, 5.4]);
  k.item('coins', [-2.6, 2.85, -2.6]);
  k.item('chest', [3.4, 1.0, 6.3]);
  return {};
}

// ------------------------------------------------------------------ props
/** The dive boat, seen from below: hull, cabin, outboard and the ladder. */
export function buildBoat() {
  const k = new Kit(), h = hullGeo(9, 3.2, 1.6, { st: 12, rg: 6 });
  k.add(h.geo, 0xe8e2d0, [0, -1.15, 0], [0, 0, 0], [1, 1, 1], 0.05);
  k.add(new THREE.BoxGeometry(3.2, 0.08, 8.6), 0x2b4a5a, [0, -0.2, 0], [0, 0, 0], [0.98, 1, 1]);
  k.box(2.2, 1.4, 2.6, 0xdcd6c4, [0, 0.9, -0.6], [0, 0, 0], false);
  k.box(0.5, 1.2, 0.5, 0x2a2a2a, [0, -0.6, -4.8], [0, 0, 0], false);
  k.box(0.15, 0.9, 0.12, 0x6a7074, [0, -1.4, -4.9], [0, 0, 0], false);
  for (let i = 0; i < 5; i++) k.box(0.7, 0.06, 0.06, 0xb8bcbe, [1.7, -0.3 - i * 0.35, -1.5], [0, 0, 0], false);
  const geo = k.build(), m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  return m;
}
/** A lift buoy at the surface with its basket on the seabed, joined by a line. */
export function buildBuoyGeo() {
  const k = new Kit();
  k.ball(0.7, 0xff7a2a, [0, 0, 0], [1, 0.8, 1], false, 1);
  k.box(0.08, 1, 0.08, 0x222222, [0, -1.0, 0], [0, 0, 0], false);
  return k.build();
}
export function buildBasketGeo() {
  const k = new Kit();
  k.box(1.6, 0.12, 1.6, 0x2a3a40, [0, 0.06, 0], [0, 0, 0], false);
  for (const [x, z] of [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]]) k.box(0.08, 1.1, 0.08, 0xffb030, [x, 0.6, z], [0, 0, 0], false);
  for (const y of [0.55, 1.1]) { k.box(1.6, 0.06, 0.06, 0xffb030, [0, y, -0.75], [0, 0, 0], false); k.box(1.6, 0.06, 0.06, 0xffb030, [0, y, 0.75], [0, 0, 0], false); k.box(0.06, 0.06, 1.6, 0xffb030, [-0.75, y, 0], [0, 0, 0], false); k.box(0.06, 0.06, 1.6, 0xffb030, [0.75, y, 0], [0, 0, 0], false); }
  k.ball(0.35, 0xff7a2a, [0, 1.6, 0], [1, 1, 1], false, 1);
  return k.build();
}

/** Valuables. Each kind: geometry, base value, weight (kg), glint colour, name. */
export const ITEMS = {
  coins: { name: 'Coin purse', value: 14, kg: 1, glint: [1, 0.85, 0.4], desc: 'A rotted purse spilling old coins.' },
  gem: { name: 'Gemstone', value: 32, kg: 0.5, glint: [1, 0.5, 0.7], desc: 'Cut stones that still catch the light.' },
  compass: { name: 'Brass compass', value: 40, kg: 1.5, glint: [1, 0.8, 0.5], desc: 'Its needle still swings north.' },
  bell: { name: "Ship's bell", value: 70, kg: 5, glint: [1, 0.75, 0.4], desc: 'Green with age, the name worn away.' },
  figurehead: { name: 'Figurehead', value: 150, kg: 9, glint: [1, 0.9, 0.7], desc: 'A carved woman with a sea-star crown.' },
  chest: { name: 'Sealed chest', value: 120, kg: 5, glint: [1, 0.85, 0.3], desc: 'Iron-banded and locked. Bring a crowbar.' },
  pearl: { name: 'Pearl', value: 55, kg: 0.3, glint: [0.9, 0.95, 1], desc: 'From a giant clam in the sunken garden.' },
  amphora: { name: 'Amphora', value: 38, kg: 4, glint: [1, 0.7, 0.5], desc: 'A clay jar, sealed with pitch.' },
  idol: { name: 'Jade idol', value: 110, kg: 2.5, glint: [0.5, 1, 0.7], desc: 'A small green figure from the drowned terrace.' },
};
export function itemGeo(kind) {
  const k = new Kit();
  switch (kind) {
    case 'coins': k.add(new THREE.CylinderGeometry(0.3, 0.34, 0.16, 8), 0x5a4026, [0, 0.08, 0]); for (let i = 0; i < 5; i++) k.add(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 8), 0xf2c443, [Math.cos(i * 2.1) * 0.25, 0.17 + i * 0.02, Math.sin(i * 2.1) * 0.25], [0.3 * i, 0, 0.4]); break;
    case 'gem': k.add(new THREE.OctahedronGeometry(0.22, 0), 0xffffff, [0, 0.25, 0], [0, 0, 0], [1, 1.3, 1], 0.2); k.add(new THREE.OctahedronGeometry(0.13, 0), 0xffffff, [0.25, 0.14, 0.1], [0.5, 0, 0.3]); break;
    case 'compass': k.add(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 12), 0xc8902e, [0, 0.06, 0]); k.add(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 12), 0xeae2c8, [0, 0.13, 0]); k.add(new THREE.BoxGeometry(0.34, 0.02, 0.04), 0xb02a20, [0, 0.15, 0], [0, 0.6, 0]); break;
    case 'bell': k.add(new THREE.LatheGeometry([[0, 0.75], [0.12, 0.74], [0.2, 0.6], [0.26, 0.3], [0.36, 0.06], [0.4, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 10), 0x7f8a4a, [0, 0, 0], [0, 0, 0], [1, 1, 1], 0.18); k.add(new THREE.TorusGeometry(0.08, 0.03, 4, 8), 0x6a7038, [0, 0.8, 0]); break;
    case 'figurehead': // a carved bust lying where it fell from the bow
      k.add(new THREE.CylinderGeometry(0.3, 0.42, 1.25, 8), 0x46668a, [0, 0.36, -0.05], [Math.PI / 2 - 0.15, 0, 0], [1, 1, 0.8], 0.15);
      k.add(new THREE.BoxGeometry(0.72, 0.16, 0.26), 0x46668a, [0, 0.62, 0.1], [0.1, 0, 0]);
      k.add(new THREE.IcosahedronGeometry(0.27, 1), 0xd8ccb4, [0, 0.42, 0.72], [0, 0, 0], [0.9, 1, 1]);
      k.add(new THREE.IcosahedronGeometry(0.29, 1), 0x4a3020, [0, 0.47, 0.6], [0, 0, 0], [1, 0.95, 1]);
      k.add(new THREE.TorusGeometry(0.22, 0.05, 4, 10), 0xd8a840, [0, 0.47, 0.84], [0.3, 0, 0]);
      for (let i = 0; i < 5; i++) { const a = -1 + i * 0.5; k.add(new THREE.ConeGeometry(0.05, 0.16, 4), 0xd8a840, [Math.sin(a) * 0.22, 0.47 + Math.cos(a) * 0.22, 0.9], [Math.PI / 2 - 0.3 + a * 0.2, 0, -a]); }
      k.add(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 8), 0x6a4428, [0, 0.4, -0.78], [Math.PI / 2, 0, 0], [1, 1, 1], 0.12); break;
    case 'chest': k.add(new THREE.BoxGeometry(0.95, 0.55, 0.62), 0x6a4426, [0, 0.28, 0]); k.add(new THREE.CylinderGeometry(0.31, 0.31, 0.95, 8, 1, false, 0, Math.PI), 0x7a4e2a, [0, 0.55, 0], [0, 0, Math.PI / 2]); for (const x of [-0.32, 0.32]) k.add(new THREE.BoxGeometry(0.08, 0.9, 0.66), 0x3a3a38, [x, 0.42, 0]); k.add(new THREE.BoxGeometry(0.14, 0.16, 0.06), 0xd0a040, [0, 0.48, 0.33]); break;
    case 'pearl': k.add(new THREE.IcosahedronGeometry(0.16, 2), 0xf4f0ea, [0, 0.16, 0], [0, 0, 0], [1, 1, 1], 0.02); break;
    case 'amphora': k.add(new THREE.LatheGeometry([[0, 0], [0.12, 0.02], [0.28, 0.3], [0.3, 0.55], [0.16, 0.85], [0.1, 0.98], [0.14, 1.05]].map(([x, y]) => new THREE.Vector2(x, y)), 9), 0xa8603a, [0, 0, 0], [0.9, 0.3, 0], [1, 1, 1], 0.14); break;
    case 'idol': k.add(new THREE.BoxGeometry(0.4, 0.12, 0.3), 0x2e8a5a, [0, 0.06, 0]); k.add(new THREE.CylinderGeometry(0.14, 0.18, 0.5, 6), 0x3aa06a, [0, 0.37, 0]); k.add(new THREE.IcosahedronGeometry(0.17, 0), 0x46b47a, [0, 0.75, 0]); k.add(new THREE.BoxGeometry(0.5, 0.08, 0.1), 0x2e8a5a, [0, 0.5, 0]); break;
  }
  return k.build();
}

// ------------------------------------------------------------------ plants and rocks
/** A kelp frond, 1 m tall before scaling: a wavy stipe with alternating blades and a float. */
export function kelpGeo() {
  const k = new Kit(), N = 9;
  for (let i = 0; i < N; i++) {
    const y = i / N, s = i % 2 ? 1 : -1;
    k.add(new THREE.PlaneGeometry(0.032, 1 / N + 0.005), 0x5a6a22, [0, y + 0.5 / N, 0], [0, 0, 0], [1, 1, 1], 0.05);
    if (i > 0) k.add(new THREE.PlaneGeometry(0.11, 0.16), 0x7a8a2a, [s * 0.06, y + 0.06, 0], [0, s * 0.6, s * 0.5], [1, 1, 1], 0.15);
  }
  k.add(new THREE.IcosahedronGeometry(0.03, 0), 0x8a8a30, [0, 1.01, 0]);
  return k.build();
}
/** A tuft of seagrass blades, 1 m before scaling. */
export function grassGeo() {
  const pos = [], r = rng(3);
  for (let i = 0; i < 6; i++) {
    const a = r() * TAU, d = r() * 0.12, x = Math.cos(a) * d, z = Math.sin(a) * d, w = 0.025 + r() * 0.015, h = 0.6 + r() * 0.4, lx = (r() - 0.5) * 0.3, lz = (r() - 0.5) * 0.3;
    const ca = Math.cos(a + 1.6) * w, sa = Math.sin(a + 1.6) * w;
    pos.push(x - ca, 0, z - sa, x + ca, 0, z + sa, x + lx * 0.5 + ca * 0.5, h * 0.55, z + lz * 0.5 + sa * 0.5);
    pos.push(x - ca, 0, z - sa, x + lx * 0.5 + ca * 0.5, h * 0.55, z + lz * 0.5 + sa * 0.5, x + lx * 0.5 - ca * 0.5, h * 0.55, z + lz * 0.5 - sa * 0.5);
    pos.push(x + lx * 0.5 - ca * 0.5, h * 0.55, z + lz * 0.5 - sa * 0.5, x + lx * 0.5 + ca * 0.5, h * 0.55, z + lz * 0.5 + sa * 0.5, x + lx, h, z + lz);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, n.getX(i) * 0.3, 1, n.getZ(i) * 0.3);
  paint(g, 0x6f8f3a, 0.2);
  return g;
}
/** Coral heads: a branching tree, a brain dome, a sea fan and a tube cluster. */
export function coralGeo(type, seed) {
  const k = new Kit(), r = rng(seed);
  if (type === 0) { const br = (x, y, z, l, rad, a, b, d) => { k.add(new THREE.CylinderGeometry(rad * 0.7, rad, l, 5), 0xffffff, [x + Math.sin(a) * Math.cos(b) * l / 2, y + Math.cos(a) * l / 2, z + Math.sin(a) * Math.sin(b) * l / 2], [Math.sin(b) * a, 0, -Math.cos(b) * a]); if (d > 0) for (let i = 0; i < 2; i++) br(x + Math.sin(a) * Math.cos(b) * l, y + Math.cos(a) * l, z + Math.sin(a) * Math.sin(b) * l, l * 0.72, rad * 0.7, a + 0.45 + r() * 0.3, b + i * Math.PI + r(), d - 1); }; br(0, 0, 0, 0.45, 0.09, 0, 0, 3); }
  else if (type === 1) k.add(new THREE.IcosahedronGeometry(0.5, 2), 0xffffff, [0, 0.15, 0], [0, 0, 0], [1, 0.6, 1], 0.25);
  else if (type === 2) { k.add(new THREE.CircleGeometry(0.6, 9, 0, Math.PI), 0xffffff, [0, 0.05, 0], [0, 0, 0], [1, 1.2, 1], 0.2); k.add(new THREE.CircleGeometry(0.6, 9, 0, Math.PI), 0xffffff, [0, 0.05, 0], [0, Math.PI, 0], [1, 1.2, 1], 0.2); }
  else for (let i = 0; i < 6; i++) { const a = r() * TAU, d = r() * 0.25, h = 0.3 + r() * 0.5; k.add(new THREE.CylinderGeometry(0.07, 0.06, h, 6, 1, true), 0xffffff, [Math.cos(a) * d, h / 2, Math.sin(a) * d], [r() * 0.2, 0, r() * 0.2]); }
  return k.build();
}
/** Bioluminescent stalk with a glowing bulb (glow comes from bright vertex colours). */
export function glowPlantGeo() {
  const k = new Kit();
  k.add(new THREE.CylinderGeometry(0.025, 0.05, 1, 5), 0x1a2a30, [0, 0.5, 0]);
  k.add(new THREE.IcosahedronGeometry(0.1, 1), 0xffffff, [0, 1.04, 0], [0, 0, 0], [1, 1.4, 1], 0.05);
  for (let i = 0; i < 3; i++) { const a = i * 2.1; k.add(new THREE.CylinderGeometry(0.012, 0.02, 0.5, 4), 0x16262c, [Math.cos(a) * 0.12, 0.3, Math.sin(a) * 0.12], [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]); k.add(new THREE.IcosahedronGeometry(0.05, 0), 0xcccccc, [Math.cos(a) * 0.24, 0.53, Math.sin(a) * 0.24]); }
  return k.build();
}
export function crystalGeo() {
  const k = new Kit();
  k.add(new THREE.OctahedronGeometry(0.3, 0), 0xffffff, [0, 0.5, 0], [0, 0, 0], [0.5, 2.2, 0.5], 0.1);
  k.add(new THREE.OctahedronGeometry(0.2, 0), 0xdddddd, [0.22, 0.3, 0.05], [0, 0, -0.5], [0.5, 2, 0.5], 0.1);
  k.add(new THREE.OctahedronGeometry(0.16, 0), 0xdddddd, [-0.2, 0.25, -0.1], [0.3, 0, 0.6], [0.5, 2, 0.5], 0.1);
  return k.build();
}
/** A lumpy boulder (radius about 1 before scaling). */
export function rockGeo(seed) {
  const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, n = noise2(seed);
  const map = new Map();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    let f = map.get(key); if (f === undefined) { f = 1 + n.fbm(x * 1.7 + z * 0.6 + 3, y * 1.7 - z * 0.9, 3) * 0.32; map.set(key, f); }
    p.setXYZ(i, x * f, y * f * 0.85, z * f);
  }
  g.computeVertexNormals();
  return paint(prep(g), 0x6e675c, 0.22);
}

// ------------------------------------------------------------------ the diver
/** The salvage diver, swimming prone along +z: wetsuit, tank, mask, head lamp, kicking fins. */
export function buildDiver() {
  const L = (c) => new THREE.MeshLambertMaterial({ color: c });
  const suit = L(0x2c3c4a), trim = L(0xff8a2a), tank = L(0xc8ccd0), skin = L(0x1c2428), glass = L(0x9fe8f8), fin = L(0xf2c230), foot = L(0x16181a);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m; };
  add(new THREE.CapsuleGeometry(0.2, 0.5, 4, 8), suit, 0, 0, 0, Math.PI / 2);
  add(new THREE.BoxGeometry(0.44, 0.1, 0.5), trim, 0, -0.1, 0.05);
  add(new THREE.CapsuleGeometry(0.11, 0.45, 4, 8), tank, 0, 0.24, -0.02, Math.PI / 2);
  add(new THREE.CylinderGeometry(0.118, 0.118, 0.12, 10), trim, 0, 0.24, 0.12, Math.PI / 2);
  add(new THREE.BoxGeometry(0.46, 0.2, 0.34), trim, 0, 0.06, 0.12);
  add(new THREE.SphereGeometry(0.035, 6, 4), L(0x333333), 0, 0.24, 0.32);
  const head = add(new THREE.SphereGeometry(0.15, 10, 8), skin, 0, 0.06, 0.5);
  add(new THREE.BoxGeometry(0.22, 0.1, 0.06), glass, 0, 0.02, 0.13, 0, 0, 0, head);
  add(new THREE.BoxGeometry(0.08, 0.07, 0.07), L(0xdddddd), 0, 0.14, 0.11, 0, 0, 0, head);
  const lampGlow = add(new THREE.CircleGeometry(0.03, 8), new THREE.MeshBasicMaterial({ color: 0xfff4c8 }), 0, 0.14, 0.15, 0, 0, 0, head);
  const limb = (x, y, z, len, rad, mat) => { const g = new THREE.Group(); g.position.set(x, y, z); body.add(g); add(new THREE.CapsuleGeometry(rad, len, 3, 6), mat, 0, 0, -len / 2 - rad, Math.PI / 2, 0, 0, g); return g; };
  const legL = limb(-0.1, -0.02, -0.38, 0.55, 0.08, suit), legR = limb(0.1, -0.02, -0.38, 0.55, 0.08, suit);
  for (const lg of [legL, legR]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.025, 0.46), fin); f.position.set(0, -0.02, -0.94); lg.add(f); const s = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.16), foot); s.position.set(0, -0.01, -0.72); lg.add(s); const st = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.165, 0.05), trim); st.position.set(0, 0, -0.3); lg.add(st); }
  const armL = limb(-0.24, 0.02, 0.22, 0.38, 0.06, suit), armR = limb(0.24, 0.02, 0.22, 0.38, 0.06, suit);
  armL.rotation.set(0.2, 0.25, 0); armR.rotation.set(0.2, -0.25, 0);
  const bag = add(new THREE.SphereGeometry(0.16, 8, 6), L(0x8a6a3a), 0.22, -0.12, -0.2);
  bag.scale.set(0.8, 0.9, 1.1);
  root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  return { root, body, head, legL, legR, armL, armR, bag, lampGlow };
}

// ------------------------------------------------------------------ creatures
/** A small reef fish along +z with a tail fin (tail wiggle is done in the vertex shader). */
export function fishGeo() {
  const k = new Kit();
  k.add(new THREE.SphereGeometry(0.5, 8, 5), 0xffffff, [0, 0, 0], [0, 0, 0], [0.12, 0.24, 0.5], 0.05);
  const tail = new THREE.BufferGeometry(); tail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.2, 0, 0.16, -0.42, 0, -0.16, -0.42], 3)); tail.computeVertexNormals();
  k.add(tail, 0xdddddd, [0, 0, 0]);
  k.add(new THREE.SphereGeometry(0.03, 4, 3), 0x111111, [0.05, 0.04, 0.17]); k.add(new THREE.SphereGeometry(0.03, 4, 3), 0x111111, [-0.05, 0.04, 0.17]);
  return k.build();
}
/** Jellyfish bell (lathe) and trailing tentacles as glowing lines. */
export function jellyGeo() {
  const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(Math.sin(t * Math.PI * 0.5) * 0.55 * (1 - 0.15 * t), Math.cos(t * Math.PI * 0.5) * 0.45)); }
  pts.push(new THREE.Vector2(0.4, -0.04));
  const bell = new THREE.LatheGeometry(pts, 14);
  const lp = [], r = rng(8);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, rr = 0.25 + r() * 0.2, len = 1.2 + r() * 1.4; let px = Math.cos(a) * rr, pz = Math.sin(a) * rr, py = 0; for (let j = 0; j < 6; j++) { const ny = py - len / 6, nx = px * 0.96, nz = pz * 0.96; lp.push(px, py, pz, nx, ny, nz); px = nx; py = ny; pz = nz; } }
  const ten = new THREE.BufferGeometry(); ten.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  return { bell, ten };
}
/** Moray eel: a tapered tube whose spine is posed every frame on the CPU. */
export function eelGeo(rings = 14, sides = 7) {
  const g = new THREE.BufferGeometry(), n = rings * sides;
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const col = new Float32Array(n * 3); _c.set(0x4a5a2a);
  for (let i = 0; i < rings; i++) for (let j = 0; j < sides; j++) { const belly = Math.cos((j / sides) * TAU) < -0.3, f = belly ? 1.6 : (1 + ((i * 7 + j * 3) % 5) * 0.06); const o = (i * sides + j) * 3; col[o] = _c.r * f; col[o + 1] = _c.g * f; col[o + 2] = _c.b * f * (belly ? 1.4 : 1); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const idx = [];
  for (let i = 0; i < rings - 1; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + ((j + 1) % sides), c = a + sides, d = b + sides; idx.push(a, c, b, b, c, d); }
  g.setIndex(idx);
  return g;
}
/** Old Lantern, the trench predator: a pale, gaping deep-sea fish with a glowing lure. */
export function buildPredator() {
  const L = (c, e = 0) => new THREE.MeshLambertMaterial({ color: c, emissive: e });
  const skin = L(0x5a6066), belly = L(0x8a8e88), dark = L(0x14181a), tooth = L(0xe8e4d0, 0x202020);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); parent.add(m); return m; };
  add(new THREE.SphereGeometry(1, 14, 10), skin, 0, 0.2, 0, 0, 0, 0, 1.5, 1.35, 2.0);
  add(new THREE.SphereGeometry(1, 12, 8), belly, 0, -0.35, 0.3, 0, 0, 0, 1.3, 0.9, 1.7);
  const tail = new THREE.Group(); tail.position.set(0, 0.1, -1.8); body.add(tail);
  add(new THREE.ConeGeometry(0.9, 2.6, 10), skin, 0, 0, -1.2, -Math.PI / 2, 0, 0, 1, 1, 0.7, tail);
  const fin = new THREE.Group(); fin.position.set(0, 0, -2.4); tail.add(fin);
  add(new THREE.BoxGeometry(0.08, 1.9, 1.1), dark, 0, 0, -0.4, 0, 0, 0, 1, 1, 1, fin);
  for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.06, 0.6, 1.0), dark, sx * 1.35, -0.3, 0.2, 0.3, 0, sx * 0.7);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.35, 1.2); body.add(jaw);
  add(new THREE.SphereGeometry(1, 12, 6, 0, TAU, Math.PI / 2, Math.PI / 2), belly, 0, 0.05, 0.2, Math.PI, 0, 0, 1.35, 0.5, 1.1, jaw);
  for (let i = 0; i < 9; i++) { const a = -1.2 + (i / 8) * 2.4; add(new THREE.ConeGeometry(0.07, 0.42, 4), tooth, Math.sin(a) * 1.15, 0.22, 0.25 + Math.cos(a) * 0.95, 0, 0, 0, 1, 1, 1, jaw); }
  for (let i = 0; i < 9; i++) { const a = -1.2 + (i / 8) * 2.4; add(new THREE.ConeGeometry(0.07, 0.5, 4), tooth, Math.sin(a) * 1.2, -0.25, 1.3 + Math.cos(a) * 0.95, Math.PI, 0, 0); }
  add(new THREE.SphereGeometry(1, 10, 6), dark, 0, -0.2, 1.6, 0, 0, 0, 1.1, 0.5, 0.6);
  const eyes = [];
  for (const sx of [-1, 1]) eyes.push(add(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xa8fff0 }), sx * 0.98, 0.72, 1.62));
  const stalk = new THREE.Group(); stalk.position.set(0, 1.4, 1.0); body.add(stalk);
  add(new THREE.CylinderGeometry(0.05, 0.08, 2.2, 5), L(0x3a4448), 0, 0.9, 0.5, 0.9, 0, 0, 1, 1, 1, stalk);
  const lure = add(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0x7ffff0 }), 0, 1.5, 1.6, 0, 0, 0, 1, 1, 1, stalk);
  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return { root, body, tail, fin, jaw, lure, eyes };
}
