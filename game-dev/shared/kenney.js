// Loads a game's packed Kenney models (tools/pack-models.mjs) and hands out copies by name.
//
//   import { loadKit } from '../shared/kenney.js';
//   const kit = await loadKit('models.glb');
//   const truck = kit.clone('firetruck');                 // an independent Object3D
//   const guard = kit.clone('guard');                     // skinned: its own skeleton
//   const mixer = new THREE.AnimationMixer(guard);
//   mixer.clipAction(kit.clip('guard', 'walk')).play();
//   const parts = kit.parts('tree');                      // [{ geometry, material }] in model space,
//                                                         // for building InstancedMeshes
//   kit.size('tree')                                      // THREE.Vector3 bounding-box size
//
// Kenney's shared palette textures are sampled with nearest filtering and no mipmaps, so
// neighbouring colours never bleed into each other at a distance.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

export async function loadKit(url, { shadows = true } = {}) {
  const gltf = await new GLTFLoader().loadAsync(url);
  const byName = new Map();
  for (const node of gltf.scene.children) byName.set(node.name, node);
  const seen = new Set();
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = shadows; o.receiveShadow = shadows;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (seen.has(m)) continue; seen.add(m);
      for (const k of ['map', 'emissiveMap']) {
        const t = m[k]; if (!t) continue;
        t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
      }
    }
  });
  const clips = new Map(gltf.animations.map((a) => [a.name, a]));
  const partsCache = new Map(), sizeCache = new Map();
  const get = (name) => { const n = byName.get(name); if (!n) throw new Error(`kenney: no model "${name}"`); return n; };
  let skinned = null;
  return {
    names: [...byName.keys()],
    has: (name) => byName.has(name),
    clone(name) {
      const src = get(name);
      if (skinned === null) { skinned = new Set(); gltf.scene.traverse((o) => { if (o.isSkinnedMesh) { let p = o; while (p.parent && p.parent !== gltf.scene) p = p.parent; skinned.add(p.name); } }); }
      const c = skinned.has(name) ? skeletonClone(src) : src.clone(true);
      c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.set(1, 1, 1);
      return c;
    },
    clip(name, clip) { const c = clips.get(`${name}:${clip}`); if (!c) throw new Error(`kenney: no clip "${name}:${clip}"`); return c; },
    parts(name) {
      if (partsCache.has(name)) return partsCache.get(name);
      const src = get(name); src.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(src.matrixWorld).invert(), out = [];
      src.traverse((o) => {
        if (!o.isMesh || o.isSkinnedMesh) return;
        const g = toFloat(o.geometry.clone()); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
        out.push({ geometry: g, material: o.material });
      });
      partsCache.set(name, out); return out;
    },
    size(name) {
      if (!sizeCache.has(name)) { const s = new THREE.Vector3(); new THREE.Box3().setFromObject(this.clone(name)).getSize(s); sizeCache.set(name, s); }
      return sizeCache.get(name).clone();
    },
    gltf,
  };
}

// Quantized attributes (normalised integers) can't hold transformed values: copy to floats.
function toFloat(g) {
  for (const k of Object.keys(g.attributes)) {
    const a = g.attributes[k];
    if (a.array instanceof Float32Array && !a.isInterleavedBufferAttribute) continue;
    const f = new Float32Array(a.count * a.itemSize);
    for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) f[i * a.itemSize + j] = a.getComponent ? a.getComponent(i, j) : [a.getX, a.getY, a.getZ, a.getW][j].call(a, i);
    g.setAttribute(k, new THREE.BufferAttribute(f, a.itemSize));
  }
  return g;
}

// Many copies of one model as InstancedMeshes (one per part). matrices: THREE.Matrix4[].
export function instanced(kit, name, matrices, { shadows = true } = {}) {
  const group = new THREE.Group();
  for (const { geometry, material } of kit.parts(name)) {
    const m = new THREE.InstancedMesh(geometry, material, Math.max(1, matrices.length));
    matrices.forEach((mx, i) => m.setMatrixAt(i, mx)); m.count = matrices.length;
    m.castShadow = shadows; m.receiveShadow = shadows; m.instanceMatrix.needsUpdate = true;
    group.add(m);
  }
  return group;
}
