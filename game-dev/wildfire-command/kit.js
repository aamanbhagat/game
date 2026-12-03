// Kenney's Car Kit, Nature Kit and City Kit (Suburban) (CC0, kenney.nl), packed into
// models.glb by tools/pack-models.mjs. Each model is baked into recentred geometry per
// material, scaled to the size of the procedural model it replaces and turned to face +X
// like the rest of this game. Kenney's materials become cheap Lambert ones; the Nature
// Kit's flat colours are swapped for this game's palette, and the Suburban houses' green
// roofs take the instance colour, so one model comes in several roof colours.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// vegetation kinds (same order as view.js KINDS) → model, height, and colours per Kenney material
export const VEG = {
  conifer: { name: 'pine', h: 1.3, colors: { leafsDark: 0x2f6b34, woodBarkDark: 0x5a3f28 } },
  broad: { name: 'oak', h: 1.0, colors: { leafsGreen: 0x4f8a3a, woodBark: 0x6b4a2e } },
  bush: { name: 'bush', h: 0.32, colors: { grass: 0x6c8a3c } },
  rock: { name: 'rock', h: 0.2, colors: { dirt: 0x8c877d, grass: 0x9b968b, _defaultMat: 0x8c877d } },
};
// house kinds → models (variants picked per house) and footprint
export const HOUSES = {
  house: ['house-a', 'house-c', 'house-g', 'house-h', 'house-i', 'house-m'],
  shop: ['house-c', 'house-m'],
  farm: ['house-a', 'house-g'],
  cabin: ['house-h', 'house-i'],
  lodge: ['house-k'],
};
export const HOUSE_SET = [...new Set(Object.values(HOUSES).flat())];
// units → model, length along +X, optional stretch and recolour of a dominant colour channel
export const UNITS = {
  engine: { name: 'firetruck', len: 1.02 },
  police: { name: 'police', len: 0.74 },
  bus: { name: 'van', len: 1.15, stretch: 1.3, swap: { ch: 'b', to: 0xf2c51b } },
  dozer: { name: 'tractor-shovel', len: 0.8, swap: { ch: 'g', to: 0xf2b705 } },
};

// Green-dominant texels (the Suburban roof swatches) take the instance colour; the
// whole house then takes a per-instance tint (scorched while burning, sooty when saved),
// and at night the pale blue window glass glows.
const HOUSE_VS = ['#include <common>', '#include <common>\nattribute vec3 aTint;\nvarying vec3 vTint;', '#include <begin_vertex>', '#include <begin_vertex>\nvTint = aTint;'];
const HOUSE_FS = `
#ifdef USE_COLOR
  float roofG = diffuseColor.g - max(diffuseColor.r, diffuseColor.b);
  diffuseColor.rgb = mix(diffuseColor.rgb, vColor.rgb * (diffuseColor.g / 0.6), smoothstep(0.1, 0.2, roofG));
#endif
  float glass = step(0.6, diffuseColor.b) * step(0.3, diffuseColor.b - diffuseColor.r) * step(0.35, diffuseColor.g) * uNight;
  diffuseColor.rgb *= vTint;`;
const swapFS = (ch, c) => {
  const o = ch === 'g' ? ['g', 'r', 'b'] : ['b', 'r', 'g'];
  return `
  float swK = smoothstep(0.08, 0.2, diffuseColor.${o[0]} - max(diffuseColor.${o[1]}, diffuseColor.${o[2]}));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${c.r.toFixed(3)}, ${c.g.toFixed(3)}, ${c.b.toFixed(3)}) * (0.45 + diffuseColor.${o[0]} * 0.75), swK);`;
};

export function prepareKit(kit) {
  const night = { value: 0 };
  const node = (name) => kit.gltf.scene.children.find((n) => n.name === name);
  const keep = new Set(); // geometries and materials shared by every mission
  function bake(name, { len, h, fit, faceX = true, stretch = 1, mat, dropDown = true, colors = null }) {
    const parts = kit.parts(name), byMat = new Map();
    for (const { geometry, material } of parts) {
      let g = geometry.clone();
      if (colors && /wood/.test(material.name)) g = trunk(g); // a plain prism: the bark's bevels cost more than the crown
      for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
      if (!g.index) { const n = g.attributes.position.count, idx = new (n > 65535 ? Uint32Array : Uint16Array)(n); for (let i = 0; i < n; i++) idx[i] = i; g.setIndex(new THREE.BufferAttribute(idx, 1)); }
      // flat palette colours as vertex colours, so a plant is one geometry and one draw call
      const key = colors ? 'vc' : material;
      if (colors) { g.deleteAttribute('uv'); C.set(colors[material.name] ?? material.color.getHex()); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([C.r, C.g, C.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
      if (!byMat.has(key)) byMat.set(key, []);
      byMat.get(key).push(g);
    }
    const out = [];
    for (const [m, gs] of byMat) out.push({ geometry: gs.length > 1 ? mergeGeometries(gs) : gs[0], src: m });
    const box = new THREE.Box3(); for (const p of out) { p.geometry.computeBoundingBox(); box.union(p.geometry.boundingBox); }
    const size = box.getSize(new THREE.Vector3());
    let s = 1;
    if (len) s = len / (size.z * stretch); else if (h) s = h / size.y;
    if (fit) s = Math.min(s, fit / Math.max(size.x, size.z));
    const mx = new THREE.Matrix4();
    if (faceX) mx.makeRotationY(Math.PI / 2); // Kenney models face +Z, this game's face +X
    mx.multiply(new THREE.Matrix4().makeScale(s, s, s * stretch));
    mx.multiply(new THREE.Matrix4().makeTranslation(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2));
    for (const p of out) {
      p.geometry.applyMatrix4(mx);
      if (dropDown) dropFaces(p.geometry); // the camera always looks down: faces pointing down are never seen
      p.geometry.computeBoundingSphere();
      p.material = mat(p.src);
      keep.add(p.geometry); keep.add(p.material);
    }
    out.size = new THREE.Vector3(size.x * s, size.y * s, size.z * s * stretch);
    return out;
  }
  const lam = new Map();
  const lambert = (key, make) => { if (!lam.has(key)) lam.set(key, make()); return lam.get(key); };

  const veg = {};
  for (const [kind, v] of Object.entries(VEG)) {
    veg[kind] = bake(v.name, { h: v.h, faceX: false, colors: v.colors, mat: () => lambert('veg', () => new THREE.MeshLambertMaterial({ vertexColors: true })) });
  }

  const houseMat = (src) => lambert('house:' + src.uuid, () => {
    const m = new THREE.MeshLambertMaterial({ map: src.map, color: 0xffffff });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uNight = night;
      sh.vertexShader = sh.vertexShader.replace(HOUSE_VS[0], HOUSE_VS[1]).replace(HOUSE_VS[2], HOUSE_VS[3]);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uNight;\nvarying vec3 vTint;')
        .replace('#include <color_fragment>', HOUSE_FS)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += vec3(1.0, 0.72, 0.32) * glass * 1.8;');
    };
    m.customProgramCacheKey = () => 'wc-house';
    return m;
  });
  const houses = {};
  for (const name of HOUSE_SET) houses[name] = bake(name, { fit: name === 'house-k' ? 1.1 : 0.86, faceX: false, mat: houseMat });

  const units = {};
  for (const [type, u] of Object.entries(UNITS)) {
    units[type] = bake(u.name, {
      len: u.len, stretch: u.stretch || 1, dropDown: false,
      mat: (src) => lambert('unit:' + type + ':' + src.uuid, () => {
        const m = new THREE.MeshLambertMaterial({ map: src.map, color: 0xffffff });
        if (u.swap) { const c = new THREE.Color(u.swap.to); m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>' + swapFS(u.swap.ch, c)); }; m.customProgramCacheKey = () => 'wc-swap-' + type; }
        return m;
      }),
    });
  }
  const ambulance = bake('ambulance', { len: 0.95, dropDown: false, mat: (src) => lambert('unit:amb:' + src.uuid, () => new THREE.MeshLambertMaterial({ map: src.map })) });
  void node;
  return { veg, houses, units, ambulance, night, keep };
}

const C = new THREE.Color();
function trunk(g) {
  g.computeBoundingBox(); const b = g.boundingBox, c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
  // the trunk part also holds branches inside the crown: keep the lower part, as thick as the base
  const h = s.y * 0.6, r = Math.min(s.x, s.z, h * 0.25) * 0.35;
  const t = new THREE.CylinderGeometry(r * 0.8, r, h, 5, 1, true).translate(c.x, b.min.y + h / 2, c.z);
  return t.toNonIndexed();
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
function dropFaces(g) {
  const p = g.attributes.position, idx = g.index.array, out = [];
  for (let t = 0; t < idx.length; t += 3) {
    _a.fromBufferAttribute(p, idx[t]); _b.fromBufferAttribute(p, idx[t + 1]).sub(_a); _c.fromBufferAttribute(p, idx[t + 2]).sub(_a);
    _b.cross(_c); const l = _b.length();
    if (l > 0 && _b.y / l > -0.75) out.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  g.setIndex(new THREE.BufferAttribute(new (idx.constructor)(out), 1));
}
