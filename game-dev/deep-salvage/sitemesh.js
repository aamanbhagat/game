// Turns a generated site into meshes: the seabed, one merged mesh per wreck, instanced
// rocks, kelp, seagrass, coral, glowing plants and crystals, valuables, the lift buoys,
// air pockets and the boat's descent line. Everything here is disposed between dives.
// With the Kenney models loaded, wrecks, wreckage, chests, boulders and reef plants are
// Kenney models (Pirate Kit, Watercraft Pack, Nature Kit), drawn as InstancedMeshes with
// our underwater materials: caustics, fog and a cold, wet tint.
import * as THREE from 'three';
import { patch, U } from './gfx.js';
import { ITEMS, itemGeo, kelpGeo, grassGeo, coralGeo, glowPlantGeo, crystalGeo, rockGeo, sailGeo, buildBuoyGeo, buildBasketGeo, Kit } from './models.js';
import { sstep, lerp } from './util.js';

const L = (o) => new THREE.MeshLambertMaterial(o);
export const MATS = {
  terrain: patch(L({ vertexColors: true })),
  wreck: patch(L({ vertexColors: true, side: THREE.DoubleSide })),
  rock: patch(L({ vertexColors: true })),
  kelp: patch(L({ vertexColors: true, side: THREE.DoubleSide }), { sway: 0.55, height: 8 }),
  grass: patch(L({ vertexColors: true, side: THREE.DoubleSide }), { sway: 0.22, height: 1, caustics: true }),
  coral: patch(L({ vertexColors: true })),
  glow: patch(L({ vertexColors: true }), { glow: 1.5, fogMul: 0.45, sway: 0.12, height: 1.2, caustics: false }),
  crystal: patch(L({ vertexColors: true, emissive: 0x081820 }), { glow: 1.1, fogMul: 0.4, caustics: false }),
  sail: patch(L({ color: 0xb9ab8c, side: THREE.DoubleSide }), { sway: 0.35, height: 4, swayDir: -1 }),
  item: patch(L({ vertexColors: true, emissive: 0x1a1408 })),
  rope: L({ color: 0xd8c070, emissive: 0x2a2410 }),
  pocket: new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uCaus: U.uCaus }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uTime; uniform sampler2D uCaus; varying vec2 vUv; varying vec3 vW;
      void main(){ float r = length(vUv - 0.5) * 2.0;
        float rip = texture2D(uCaus, vW.xz * 0.9 + uTime * 0.06).r * 0.6 + texture2D(uCaus, vW.xz * 1.4 - uTime * 0.05).r * 0.4;
        float a = smoothstep(1.0, 0.55, r) * (0.45 + rip * 0.35); gl_FragColor = vec4(mix(vec3(0.6, 0.85, 0.9), vec3(0.95, 1.0, 1.0), rip), a * 0.75); }`,
  }),
};
const CORAL_COL = [0xff7a6a, 0xffa040, 0xb070e0, 0xffd860, 0x50d0c0, 0xe04870];
let shared = null;
function sharedGeos() {
  if (shared) return shared;
  shared = { kelp: kelpGeo(), grass: grassGeo(), coral: [0, 1, 2, 3].map((t) => coralGeo(t, 11 + t)), glow: glowPlantGeo(), crystal: crystalGeo(), rocks: [rockGeo(3), rockGeo(17)], items: {}, buoy: buildBuoyGeo(), basket: buildBasketGeo() };
  for (const k of Object.keys(ITEMS)) shared.items[k] = itemGeo(k);
  return shared;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler(), _c = new THREE.Color(), _c2 = new THREE.Color();
// ---- Kenney models
// Boulders: Nature Kit rocks with mossy tops in the shallows, bare stones deeper down.
const ROCKS = { shallow: ['rock_largeD', 'rock_tallA'], deep: ['stone_largeD', 'stone_tallA'] };
const SEA_PLANTS = ['plant_bushDetailed', 'grass_leafsLarge'];
// Underwater: Kenney's bright colours pushed toward the sea's blue-green and darkened a little.
const WET = new THREE.Color(0.7, 0.86, 0.84);
let kitMats = null;
/** Our patched (caustics, fog) Lambert copies of the kit's materials, one set per options. */
function kitMat(src, o = {}) {
  kitMats = kitMats || new Map();
  const key = src.uuid + JSON.stringify(o);
  if (!kitMats.has(key)) {
    const col = src.color.clone().multiply(WET);
    // Nature Kit's bright grass tops become dark olive weed, its earth a muddier brown
    if (!src.map && src.color.g > src.color.r * 1.2 && src.color.g > src.color.b) col.multiply(_c2.setRGB(0.62, 0.62, 0.5));
    else if (!src.map && src.color.r > src.color.b * 1.3) col.multiply(_c2.setRGB(0.85, 0.85, 0.9));
    const m = new THREE.MeshLambertMaterial({ map: src.map || null, color: col, side: o.side || THREE.FrontSide, emissive: o.emissive || 0x000000 });
    kitMats.set(key, patch(m, o.sway ? { sway: o.sway, height: o.height || 1 } : {}));
  }
  return kitMats.get(key);
}
/** A unit-sized boulder from a Kenney rock: centred, about 2.3 wide and 1.9 tall like ours. */
const rockFit = new Map();
function rockMatrix(kit, name) {
  if (!rockFit.has(name)) {
    const b = new THREE.Box3(); for (const { geometry } of kit.parts(name)) { geometry.computeBoundingBox(); b.union(geometry.boundingBox); }
    const c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3());
    rockFit.set(name, new THREE.Matrix4().makeScale(2.3 / z.x, 1.9 / z.y, 2.3 / z.z).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)));
  }
  return rockFit.get(name);
}
/** InstancedMeshes (one per part) of a kit model; `local` is applied before each instance matrix. */
function kitInst(kit, name, list, setup, o = {}) {
  const out = [];
  for (const { geometry, material } of kit.parts(name)) {
    const m = inst(geometry, kitMat(material, o), list, setup, o.shadow);
    if (o.local) { const L = o.local; for (let i = 0; i < list.length; i++) { m.getMatrixAt(i, _m); m.setMatrixAt(i, _m.multiply(L)); } m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); }
    m.userData.kit = true; out.push(m);
  }
  return out;
}

function inst(geo, mat, list, setup, shadow = false) {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
  list.forEach((o, i) => { setup(o, _p, _q, _s, _c); _m.compose(_p, _q, _s); m.setMatrixAt(i, _m); m.setColorAt(i, _c); });
  m.count = list.length; m.userData.full = list.length;
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.computeBoundingSphere(); m.castShadow = shadow; m.receiveShadow = true;
  return m;
}

export function buildSiteMeshes(site, kit = null) {
  const G = sharedGeos(), group = new THREE.Group(), own = [];
  // --- seabed: sand in the shallows, silt and rock deeper, darker in the trench
  const N = site.N, n1 = N + 1, pos = new Float32Array(n1 * n1 * 3), col = new Float32Array(n1 * n1 * 3), idx = [];
  const sand = new THREE.Color(0xb3a581), silt = new THREE.Color(0x6d7470), rockC = new THREE.Color(0x5e564a), algae = new THREE.Color(0x6f8a4a), deep = new THREE.Color(0x2c3438), nrm = new THREE.Vector3();
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const o = j * n1 + i, x = site.x0 + i * site.cs, z = site.z0 + j * site.cs, y = site.H[o];
    pos[o * 3] = x; pos[o * 3 + 1] = y; pos[o * 3 + 2] = z;
    site.normalAt(x, z, nrm);
    const d = -y, slope = 1 - nrm.y, h = Math.sin(x * 0.37 + z * 0.21) * 0.5 + Math.sin(x * 0.11 - z * 0.17) * 0.5;
    _c.copy(sand).lerp(silt, sstep(18, 55, d + h * 4)).lerp(deep, sstep(70, 120, d));
    if (d < 26 && h > 0.2) _c.lerp(algae, (h - 0.2) * 0.6);
    _c.lerp(rockC, sstep(0.18, 0.45, slope + h * 0.05));
    const f = 0.92 + (Math.sin(x * 2.1) * Math.sin(z * 1.7)) * 0.08;
    col[o * 3] = _c.r * f; col[o * 3 + 1] = _c.g * f; col[o * 3 + 2] = _c.b * f;
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * n1 + i, b = a + 1, c = a + n1, d = c + 1; idx.push(a, c, d, a, d, b); }
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); tg.setAttribute('color', new THREE.BufferAttribute(col, 3)); tg.setIndex(idx); tg.computeVertexNormals(); tg.computeBoundingSphere();
  const terrain = new THREE.Mesh(tg, MATS.terrain); terrain.receiveShadow = true; group.add(terrain); own.push(tg);
  // --- wrecks and props: one merged mesh per feature
  const misc = new Kit();
  for (const c of site.clams) { const mk = misc.mark(); misc.add(new THREE.SphereGeometry(0.75, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0x8a7aa0, [0, 0, 0], [0, 0, 0], [1, 0.45, 0.8], 0.15); misc.add(new THREE.SphereGeometry(0.75, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2), 0x9a88b0, [0, 0.05, -0.3], [-0.9, 0, 0], [1, 0.45, 0.8], 0.15); misc.add(new THREE.SphereGeometry(0.6, 8, 4), 0x40c0c0, [0, 0.02, 0.05], [0, 0, 0], [1, 0.12, 0.7], 0.1); misc.transform(mk, new THREE.Matrix4().compose(new THREE.Vector3(c.x, site.heightAt(c.x, c.z), c.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, c.yaw, 0)), new THREE.Vector3(1, 1, 1))); }
  for (const v of site.vents) misc.add(new THREE.ConeGeometry(1.6, 1.8, 8, 1, true), 0x3a3430, [v.x, v.y - 0.4, v.z], [0, 0, 0], [1, 1, 1], 0.25);
  // descent line from the boat to its weight on the seabed
  const lineH = -site.boat.floor - 1;
  const lx = 3.8 * site.az, lz = -3.8 * site.ax, line = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, lineH, 5), MATS.rope); line.position.set(lx, -1 - lineH / 2, lz); group.add(line); own.push(line.geometry);
  const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.5, 8), MATS.rope); weight.position.set(lx, site.heightAt(lx, lz) + 0.25, lz); group.add(weight); own.push(weight.geometry);
  const placed = new Map();
  for (const kk of [...site.kits.map((k) => k.kit), misc]) {
    for (const md of kk.models) (placed.get(md.name) || placed.set(md.name, []).get(md.name)).push(md.m);
    const geo = kk.build(!kit); kk.models = [];
    if (!geo) continue;
    const m = new THREE.Mesh(geo, MATS.wreck); m.castShadow = true; m.receiveShadow = true; group.add(m); own.push(geo);
  }
  const kitMeshes = [];
  if (kit) for (const [name, ms] of placed) {
    const big = name === 'ship-wreck' || name.startsWith('cargo');
    for (const m of kitInst(kit, name, ms, (mx, p, q, s, c) => { mx.decompose(p, q, s); c.setScalar(big ? 0.82 : 0.9); }, { shadow: true, side: big ? THREE.DoubleSide : THREE.FrontSide })) { kitMeshes.push(m); group.add(m); }
  }
  for (const s of site.sails) { const g = sailGeo(s.w, s.h, s.seed); const m = new THREE.Mesh(g, MATS.sail); m.matrixAutoUpdate = false; m.matrix.copy(s.m); m.castShadow = true; group.add(m); own.push(g); }
  // --- instanced scenery
  const rockSetup = (o, p, q, s, c) => { p.set(o.x, o.y, o.z); q.setFromEuler(_e.set(0.3 * Math.sin(o.ry * 3), o.ry, 0.2 * Math.cos(o.ry * 5))); s.set(o.s, o.sy, o.s); c.setHex(o.tint ? 0x7c8288 : 0x9a9488).multiplyScalar(0.85 + 0.3 * Math.abs(Math.sin(o.ry * 7))); };
  let rockMeshes;
  if (kit) {
    // the cavern's dome stays our lumpy boulders; the rest are Kenney rocks, picked by depth
    const cave = site.rocks.filter((o) => o.tint), open = site.rocks.filter((o) => !o.tint);
    rockMeshes = [inst(G.rocks[0], MATS.rock, cave, rockSetup, true)];
    const kitRockSetup = (o, p, q, s, c) => { rockSetup(o, p, q, s, c); c.setHex(o.y > -30 ? 0xa8a49a : 0x8e9498).multiplyScalar(0.8 + 0.25 * Math.abs(Math.sin(o.ry * 7))); };
    for (const band of ['shallow', 'deep']) ROCKS[band].forEach((name, i) => {
      const list = open.filter((o, k) => (o.y > -30) === (band === 'shallow') && k % ROCKS[band].length === i);
      if (list.length) rockMeshes.push(...kitInst(kit, name, list, kitRockSetup, { shadow: true, local: rockMatrix(kit, name) }));
    });
  } else {
    const rocksA = site.rocks.filter((_, i) => i % 2 === 0), rocksB = site.rocks.filter((_, i) => i % 2 === 1);
    rockMeshes = [inst(G.rocks[0], MATS.rock, rocksA, rockSetup, true), inst(G.rocks[1], MATS.rock, rocksB, rockSetup, true)];
  }
  const kelp = inst(G.kelp, MATS.kelp, site.kelp, (o, p, q, s, c) => { p.set(o.x, o.y, o.z); q.setFromEuler(_e.set(0, o.ry, 0)); s.set(o.s * 0.55, o.s, o.s * 0.55); c.setRGB(0.8 + o.c * 0.4, 0.85 + o.c * 0.3, 0.7 + o.c * 0.2); }, true);
  const grass = inst(G.grass, MATS.grass, site.grass, (o, p, q, s, c) => { p.set(o.x, o.y, o.z); q.setFromEuler(_e.set(0, o.ry, 0)); s.set(o.s, o.s, o.s); c.setRGB(0.75 + o.c * 0.5, 0.8 + o.c * 0.35, 0.6 + o.c * 0.3); });
  // coral: ours, except that with the models the sea fans become Nature Kit bushes and leafy clumps
  const coralSetup = (o, p, q, s, c) => { p.set(o.x, o.y - 0.05, o.z); q.setFromEuler(_e.set(0, o.ry, 0)); s.set(o.s, o.s, o.s); c.setHex(CORAL_COL[o.c]); };
  const corals = [0, 1, 2, 3].filter((t) => !kit || t !== 2).map((t) => inst(G.coral[t], MATS.coral, site.coral.filter((o) => o.t === t), coralSetup));
  if (kit) SEA_PLANTS.forEach((name, i) => {
    const list = site.coral.filter((o, k) => o.t === 2 && k % 2 === i);
    const setup = (o, p, q, s, c) => { coralSetup(o, p, q, s, c); s.multiplyScalar(i ? 2.6 : 2.0); c.lerp(_c2.setRGB(0.55, 0.9, 0.7), 0.35); };
    corals.push(...kitInst(kit, name, list, setup, { sway: 0.25, height: 1.2, side: THREE.DoubleSide }));
  });
  const glow = inst(G.glow, MATS.glow, site.glow, (o, p, q, s, c) => { p.set(o.x, o.y, o.z); q.setFromEuler(_e.set(0, o.ry, 0)); s.set(o.s, o.s, o.s); c.setHex(o.c); });
  const crystals = inst(G.crystal, MATS.crystal, site.crystals, (o, p, q, s, c) => { p.set(o.x, o.y, o.z); q.setFromEuler(_e.set(Math.sin(o.s * 9) * 0.3, o.s * 7, Math.cos(o.s * 5) * 0.3)); s.set(o.s, o.s, o.s); c.setHex(o.c); });
  for (const m of [...rockMeshes, kelp, grass, ...corals, glow, crystals]) group.add(m);
  // --- valuables: one instanced mesh per kind, with a slot per item
  const itemMeshes = {}, slot = [];
  for (const kind of Object.keys(ITEMS)) {
    const list = site.items.filter((it) => it.kind === kind); if (!list.length) continue;
    const setup = (o, p, q, s, c) => { p.set(o.x, o.y, o.z); q.setFromEuler(_e.set(0, o.ry, 0)); s.set(1, 1, 1); c.setHex(kind === 'gem' ? [0xff4060, 0x40e070, 0x5080ff][o.id % 3] : 0xffffff); };
    const m = kit && kind === 'chest' ? kitInst(kit, 'chest', list, setup, { local: new THREE.Matrix4().makeScale(0.75, 0.75, 0.75), emissive: 0x1a1408 })[0] : inst(G.items[kind], MATS.item, list, setup);
    m.castShadow = true; itemMeshes[kind] = m; group.add(m);
    list.forEach((it, i) => { slot[it.id] = { mesh: m, i }; });
  }
  // --- lift buoys, baskets and lines; air pockets
  const buoyMeshes = [];
  for (const b of site.buoys) {
    const top = new THREE.Mesh(G.buoy, MATS.wreck); top.position.set(b.x, -0.15, b.z); group.add(top);
    const bask = new THREE.Mesh(G.basket, MATS.wreck); bask.position.set(b.x, b.y, b.z); bask.castShadow = true; group.add(bask);
    const h = -b.y - 1.6; const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, h, 4), MATS.rope); ln.position.set(b.x, b.y + 1.6 + h / 2, b.z); group.add(ln); own.push(ln.geometry);
    buoyMeshes.push({ top, bask });
  }
  for (const pk of site.pockets) { const g = new THREE.CircleGeometry(pk.r + 0.6, 20); g.rotateX(Math.PI / 2); const m = new THREE.Mesh(g, MATS.pocket); m.position.set(pk.x, pk.y + 0.5, pk.z); m.renderOrder = 4; group.add(m); pk.mesh = m; own.push(g); }

  const dense = [kelp, grass, ...corals, glow];
  void kitMeshes;
  return {
    group, terrain, itemMeshes, buoyMeshes,
    get instances() { let s = 0; group.traverse((o) => { if (o.isInstancedMesh) s += o.count; }); return s; },
    get capacity() { let s = 0; group.traverse((o) => { if (o.isInstancedMesh) s += o.instanceMatrix.count; }); return s; },
    /** Scale the dense scenery for the quality tier (instances are stored in random order). */
    setDensity(k) { for (const m of dense) m.count = Math.round(m.userData.full * (m === grass ? k * k : k)); },
    setShadows(on) { for (const m of [...rockMeshes, kelp]) m.castShadow = on; },
    hideItem(id) { const s = slot[id]; if (!s) return; s.mesh.getMatrixAt(s.i, _m); _m.decompose(_p, _q, _s); _m.compose(_p, _q, _s.set(0, 0, 0)); s.mesh.setMatrixAt(s.i, _m); s.mesh.instanceMatrix.needsUpdate = true; },
    dispose() { for (const g of own) g.dispose(); group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); }); group.removeFromParent(); },
  };
}
