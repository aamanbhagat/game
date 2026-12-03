// Kenney's City Kits, Train Kit and Car Kit (CC0, kenney.nl), packed into
// models.glb by tools/pack-models.mjs. This file turns each model into baked,
// recentred geometry per material, ready for InstancedMeshes, and swaps the
// kit's standard materials for cheaper Lambert ones. Wheels become boxes:
// at this scale nobody sees the tyres, and they were two thirds of a car's
// triangles. House roofs (the kit's green swatch) take the instance colour,
// so one model comes in terracotta, slate, brown or green.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Which models stand for each zone and density level. Heights grow with the level.
export const BUILDINGS = {
  r1: ['house-a', 'house-g', 'house-h', 'house-i', 'house-m'],
  r2: ['house-c', 'house-e', 'house-k', 'house-o', 'house-s', 'house-u'],
  r3: ['shop-a', 'shop-b', 'shop-d', 'house-p'],
  r4: ['shop-f', 'shop-g', 'tower-e'],
  c1: ['shop-c', 'shop-e', 'shop-h'],
  c2: ['shop-a', 'shop-b', 'shop-d', 'shop-h'],
  c3: ['shop-f', 'shop-g', 'tower-a', 'tower-e'],
  c4: ['tower-b', 'tower-c', 'tower-d', 'tower-e'],
  i1: ['factory-h', 'factory-i', 'factory-k', 'factory-s'],
  i2: ['factory-g', 'factory-o', 'factory-p'],
  i3: ['factory-d', 'factory-e'],
  i4: ['factory-f', 'factory-n'],
};
// uniform scale per family so doors and windows match between neighbours; wide models shrink to fit a tile
const SCALE = { house: 0.66, shop: 0.86, tower: 0.7, factory: 0.5 };
export const CARS = ['sedan', 'taxi', 'suv', 'van', 'hatchback-sports', 'truck', 'police'];
export const CAR_WEIGHTS = [5, 1.2, 3, 2, 2, 1.2, 0.4];
// each model's main colour, for the little stand-in cars seen from afar
export const CAR_COLORS = [0xe8603c, 0xf5c542, 0x4a6fd0, 0xf2c14e, 0x4fb36a, 0x4fae67, 0xf2f2f2];

const ROOF = `
#ifdef USE_COLOR
  float roofG = diffuseColor.g - max(diffuseColor.r, diffuseColor.b);
  float roofK = smoothstep(0.1, 0.2, roofG);
  diffuseColor.rgb = mix(diffuseColor.rgb, vColor.rgb * (diffuseColor.g / 0.6), roofK);
#endif`;

// The commercial and industrial kits are dark slate; lift their darks (a screen blend) so offices
// and factories sit in the same pale, sunny diorama as the houses, then apply the instance tint.
const LIFT = `
  diffuseColor.rgb = 1.0 - (1.0 - diffuseColor.rgb) * 0.8;
#ifdef USE_COLOR
  diffuseColor.rgb *= vColor.rgb;
#endif`;

/** Prepared geometry: get(name, opts) → [{ geometry, material }] merged per material. */
export function prepareKit(kit) {
  const mats = new Map();
  function material(src, roof, lift) {
    const key = src.uuid + (roof ? ':roof' : '') + (lift ? ':lift' : '');
    if (!mats.has(key)) {
      const m = new THREE.MeshLambertMaterial({ map: src.map, color: 0xffffff });
      if (roof) { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', ROOF); }; m.customProgramCacheKey = () => 'kenney-roof'; }
      if (lift) { m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', LIFT); }; m.customProgramCacheKey = () => 'kenney-lift'; }
      mats.set(key, m);
    }
    return mats.get(key);
  }
  const node = (name) => kit.gltf.scene.children.find((n) => n.name === name);
  const cache = new Map();
  /**
   * opts: center (recentre on the footprint, floor at y 0; default true), scale, fit (largest
   * footprint allowed, shrinks the scale), boxWheels, roof (recolourable roofs), stretch [x, y, z].
   */
  function get(name, opts = {}) {
    const key = name + JSON.stringify(opts);
    if (cache.has(key)) return cache.get(key);
    const parts = kit.parts(name), src = node(name), names = [];
    src.traverse((o) => { if (o.isMesh && !o.isSkinnedMesh) names.push(o.name || (o.parent && o.parent.name) || ''); });
    const byMat = new Map();
    parts.forEach(({ geometry, material: m }, k) => {
      let g = geometry.clone();
      for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
      if (!g.index) g = indexed(g);
      if (opts.boxWheels && /wheel/.test(names[k])) g = wheelBox(g);
      if (!byMat.has(m)) byMat.set(m, []);
      byMat.get(m).push(g);
    });
    const out = [];
    for (const [m, gs] of byMat) out.push({ geometry: gs.length > 1 ? mergeGeometries(gs) : gs[0], material: material(m, !!opts.roof, !!opts.lift) });
    // recentre and scale all parts together
    const box = new THREE.Box3(); for (const p of out) { p.geometry.computeBoundingBox(); box.union(p.geometry.boundingBox); }
    const size = box.getSize(new THREE.Vector3());
    let s = opts.scale ?? 1; if (opts.fit) s = Math.min(s, opts.fit / Math.max(size.x, size.z));
    const st = opts.stretch || [1, 1, 1];
    const mx = new THREE.Matrix4().makeScale(s * st[0], s * st[1], s * st[2]);
    if (opts.center !== false) mx.multiply(new THREE.Matrix4().makeTranslation(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2));
    // the camera always looks down at the same pitch, so faces pointing down are never seen
    for (const p of out) { p.geometry.applyMatrix4(mx); keepFaces(p.geometry, (n) => n.y > -0.75); p.geometry.computeBoundingSphere(); p.geometry.computeBoundingBox(); }
    out.height = size.y * s * st[1]; out.scale = s; out.size = new THREE.Vector3(size.x * s * st[0], size.y * s * st[1], size.z * s * st[2]);
    cache.set(key, out);
    return out;
  }
  function building(name) {
    const fam = name.split('-')[0];
    return get(name, { scale: SCALE[fam], fit: fam === 'factory' ? 0.94 : 0.9, roof: fam === 'house', lift: fam !== 'house' });
  }
  return { get, building, materials: mats };
}

// rebuild the index with only the triangles whose geometric normal (and area) pass
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3();
function keepFaces(g, test) {
  const p = g.attributes.position, idx = g.index.array, out = [];
  for (let t = 0; t < idx.length; t += 3) {
    _a.fromBufferAttribute(p, idx[t]); _b.fromBufferAttribute(p, idx[t + 1]).sub(_a); _c.fromBufferAttribute(p, idx[t + 2]).sub(_a);
    _n.crossVectors(_b, _c); const area = _n.length() / 2; if (area > 0) _n.divideScalar(area * 2);
    if (area > 0 && test(_n, area)) out.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  g.setIndex(new THREE.BufferAttribute(new (idx.constructor)(out), 1));
  return g;
}
/** A far version of prepared parts: the same vertices, without triangles smaller than minArea. */
export function farParts(parts, minArea) {
  return parts.map((p) => { const g = new THREE.BufferGeometry(); for (const k in p.geometry.attributes) g.setAttribute(k, p.geometry.attributes[k]); g.setIndex(p.geometry.index.clone()); keepFaces(g, (n, a) => a >= minArea); g.boundingSphere = p.geometry.boundingSphere; return { geometry: g, material: p.material }; });
}
function indexed(g) {
  const n = g.attributes.position.count, idx = new (n > 65535 ? Uint32Array : Uint16Array)(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  g.setIndex(new THREE.BufferAttribute(idx, 1)); return g;
}
// a wheel (or a bogie) as one box coloured like its tread
function wheelBox(g) {
  g.computeBoundingBox(); const b = g.boundingBox, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
  const p = g.attributes.position, uv = g.attributes.uv; let best = 0, bu = 0, bv = 0;
  for (let i = 0; i < p.count; i++) { const d = (p.getY(i) - c.y) ** 2 + (p.getZ(i) - c.z) ** 2; if (d > best) { best = d; bu = uv.getX(i); bv = uv.getY(i); } }
  const box = new THREE.BoxGeometry(s.x, s.y * 0.92, s.z * 0.92).translate(c.x, c.y, c.z);
  const u = box.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, bu, bv);
  return box;
}
