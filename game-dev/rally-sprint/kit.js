// Kenney's Car Kit, Racing Kit and Nature Kit (CC0, kenney.nl), packed into models.glb
// by tools/pack-models.mjs. The cars keep their Kenney bodies and wheels, refitted to
// each car's own wheelbase and track so the physics wheels sit in the arches; the body
// paint takes the chosen livery's main colour. Trees, rocks and the racing props are
// baked into single vertex-coloured geometries (one InstancedMesh each), with the
// trees' flat colours swapped for each biome's palette.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// car kind → Kenney model, and which hue its paint is (to recolour with the livery)
export const CAR_MODELS = { hatch: { name: 'hatchback-sports', paint: 'g' }, sedan: { name: 'sedan-sports', paint: 'r' }, coupe: { name: 'race', paint: 'r' }, buggy: { name: 'suv', paint: 'g' } };
// biome tree kinds (track.js treeGeos order) → Kenney model and height in metres
const TREES = {
  spruce: { name: 'spruce', h: 6.4 }, broad: { name: 'broad', h: 5.6 }, pine: { name: 'pine', h: 7.2 }, cypress: { name: 'cypress', h: 7.2 },
};
const LEAVES = {
  forest: { spruce: 0x2a4a2c, broad: 0x4a6e2c, pine: 0x34573a },
  mountain: { spruce: 0x2f4b2e, broad: 0x4f6f30, pine: 0x3a5c34 },
  coast: { cypress: 0x2f4f31, pine: 0x3d6035, broad: 0x587a32 },
  snow: { spruce: 0x2b4a34, broad: 0x4a6a3a, pine: 0x2e4c36 },
};
const BARK = 0x5e4330;

const C = new THREE.Color();
function indexed(g) {
  if (g.index) return g;
  const n = g.attributes.position.count, idx = new (n > 65535 ? Uint32Array : Uint16Array)(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  g.setIndex(new THREE.BufferAttribute(idx, 1)); return g;
}
function clean(g, keep = ['position', 'normal', 'uv']) { for (const a of Object.keys(g.attributes)) if (!keep.includes(a)) g.deleteAttribute(a); return indexed(g); }

export function prepareKit(kit) {
  const node = (name) => kit.gltf.scene.children.find((n) => n.name === name);
  function named(name) { const names = []; node(name).traverse((o) => { if (o.isMesh && !o.isSkinnedMesh) names.push(o.name || (o.parent && o.parent.name) || ''); }); return kit.parts(name).map((p, k) => ({ ...p, name: names[k] })); }

  /** A model as one vertex-coloured geometry, scaled to height h (or by s), standing on y 0. */
  function flat(name, { h, s, colors = {}, snow = false, yaw = 0 }) {
    const gs = [];
    for (const { geometry, material } of kit.parts(name)) {
      const g = clean(geometry.clone(), ['position', 'normal']);
      const hex = colors[material.name];
      if (hex !== undefined) C.set(hex); else C.copy(material.color);
      const n = g.attributes.position.count, a = new Float32Array(n * 3), nor = g.attributes.normal, leafy = /leaf/.test(material.name);
      for (let i = 0; i < n; i++) {
        // snow lies on the upward faces of the crowns
        if (snow && leafy && nor.getY(i) > 0.45) a.set([0.86, 0.9, 0.95], i * 3); else a.set([C.r, C.g, C.b], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(a, 3));
      gs.push(g);
    }
    const g = gs.length > 1 ? mergeGeometries(gs) : gs[0];
    g.computeBoundingBox(); const b = g.boundingBox, size = b.getSize(new THREE.Vector3());
    const k = s ?? h / size.y;
    g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2).rotateY(yaw).scale(k, k, k);
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }

  const trees = {};
  function treeGeos(biome) {
    if (trees[biome]) return trees[biome];
    const kinds = biome === 'forest' ? ['spruce', 'broad', 'pine'] : biome === 'coast' ? ['cypress', 'pine', 'broad'] : biome === 'snow' ? ['spruce', 'spruce'] : ['spruce', 'pine'];
    const pal = LEAVES[biome] || LEAVES.mountain;
    const leafCols = (kind) => ({ leafsDark: pal[kind], leafsGreen: pal[kind], leafsDarkFall: pal[kind], woodBark: BARK, woodBarkDark: BARK });
    const geos = kinds.map((kind) => flat(TREES[kind].name, { h: TREES[kind].h, colors: leafCols(kind), snow: biome === 'snow' }));
    const rock = flat('rock', { h: 1.3, colors: { dirt: 0x8a8378, grass: biome === 'snow' ? 0xe8eef4 : 0x7d8a52, _defaultMat: 0x8a8378 } });
    return (trees[biome] = { trees: geos, rock });
  }

  // racing props (Racing Kit tiles are about 10 m)
  const props = {
    rail: flat('rail', { s: 1 }), // stretched to each segment at placement
    barrierRed: flat('barrierRed', { s: 5 }), barrierWhite: flat('barrierWhite', { s: 5 }),
    grandStand: flat('grandStandCovered', { s: 9 }), tent: flat('tent', { s: 4.6 }), tentLong: flat('tentLong', { s: 4.6 }),
    bannerRed: flat('bannerTowerRed', { s: 3.6 }), bannerGreen: flat('bannerTowerGreen', { s: 3.6 }),
    flagRed: flat('flagRed', { s: 3 }), flagGreen: flat('flagGreen', { s: 3 }),
    cone: flat('cone', { h: 0.7 }),
  };
  props.rail.computeBoundingBox();
  const propMat = new THREE.MeshLambertMaterial({ vertexColors: true });

  // ---- cars ----
  const cars = {};
  function car(kind) {
    if (cars[kind]) return cars[kind];
    const M = CAR_MODELS[kind], parts = named(M.name);
    const body = [], wheels = {};
    for (const p of parts) {
      const m = /wheel-(front|back)-(left|right)/.exec(p.name);
      const g = clean(p.geometry.clone());
      if (m) wheels[m[1] + '-' + m[2]] = g; else body.push(g);
    }
    // wheel centres and size in model space
    const wc = {}; let kr = 0;
    for (const [k, g] of Object.entries(wheels)) { g.computeBoundingBox(); const b = g.boundingBox; wc[k] = b.getCenter(new THREE.Vector3()); kr = Math.max(kr, (b.max.y - b.min.y) / 2); g.translate(-wc[k].x, -wc[k].y, -wc[k].z); }
    const bodyG = body.length > 1 ? mergeGeometries(body) : body[0];
    const map = parts[0].material.map;
    return (cars[kind] = { bodyG, wheels, wc, kr, map, hue: M.paint });
  }
  return { treeGeos, props, propMat, car };
}
