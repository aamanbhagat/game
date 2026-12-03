// The scene, synced from the sim. Made in code: a banded gas giant with drifting storms and
// a thin ring, a starfield, the sun and its glare, the salvage ship's hull and tractor beam,
// jetpack plumes, live conduits, vents, glowing tethers, sparks and the flare shadows.
// When models.glb has loaded (setKit), the salvager, containers, rocks, debris, girders,
// station arms, the tug drone and the modules on the ship are Kenney models (space-kit and
// space-station-kit, CC0), relit with the same sun rim light; without it everything falls
// back to the shapes built here.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, noise2, TAU, clamp, lerp } from './util.js';

const U = { uTime: { value: 0 }, uSun: { value: new THREE.Vector3(1, 0.3, 0.5).normalize() }, uRim: { value: new THREE.Color(1, 0.85, 0.65) } };
/** Rim light from the sun on every lit object, so silhouettes read against space. */
function rimPatch(mat, k = 0.9) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uSun = U.uSun; sh.uniforms.uRim = U.uRim;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSun; uniform vec3 uRim;')
      .replace('#include <opaque_fragment>', `{ vec3 Nw = normalize(normal); float fr = pow(1.0 - clamp(abs(dot(Nw, normalize(vViewPosition))), 0.0, 1.0), 3.0);
        float lit = clamp(dot(inverseTransformDirection(Nw, viewMatrix), uSun) * 0.7 + 0.3, 0.0, 1.0); outgoingLight += uRim * fr * lit * ${k.toFixed(2)}; }
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'rim' + k;
  return mat;
}
const L = (c, o = {}) => rimPatch(new THREE.MeshLambertMaterial({ color: c, ...o }));
const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);

function painted(parts) { // [geo, hex, [x,y,z], [rx,ry,rz], [sx,sy,sz]]
  const gs = parts.map(([g0, hex, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]]) => {
    let g = g0.index ? g0.toNonIndexed() : g0; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(_m.compose(_v.set(...p), _q.setFromEuler(_e.set(...r)), _s.set(...s)));
    _c.set(hex); const n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const f = 0.92 + ((i / 3 | 0) * 0.618 % 1) * 0.14; a[i * 3] = _c.r * f; a[i * 3 + 1] = _c.g * f; a[i * 3 + 2] = _c.b * f; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
  });
  return mergeGeometries(gs);
}
// ---------------------------------------------------------------- Kenney models
let K = null; // set by setKit: { prep(name), mesh(name, s), inst(name, n) }
const KMAT = new Map();
/** A kit material as our rim-lit Lambert (keeps its colour and palette texture). tint multiplies. */
function kmat(m, tint = 0xffffff) {
  const key = m.uuid + tint; let k = KMAT.get(key); if (k) return k;
  k = L(new THREE.Color(m.color).multiply(_c.set(tint)).getHex(), m.map ? { map: m.map } : {}); KMAT.set(key, k); return k;
}
function makeKit(kit) {
  const cache = new Map();
  /** parts recoloured, with the matrix that moves the model's bounding-box centre to the origin */
  const prep = (name, tint) => {
    const key = name + (tint || ''); if (cache.has(key)) return cache.get(key);
    const parts = kit.parts(name).map(({ geometry, material }) => ({ geometry, material: kmat(material, tint) }));
    const b = new THREE.Box3(); for (const p of parts) { p.geometry.computeBoundingBox(); b.union(p.geometry.boundingBox); }
    const c = b.getCenter(new THREE.Vector3()), size = b.getSize(new THREE.Vector3());
    const o = { parts, size, C: new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z) }; cache.set(key, o); return o;
  };
  /** one centred copy as a Group of plain meshes; s = uniform scale or [x, y, z] */
  const mesh = (name, s = 1, tint) => {
    const P = prep(name, tint), g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
    inner.scale.set(...(Array.isArray(s) ? s : [s, s, s]));
    for (const { geometry, material } of P.parts) { const m = new THREE.Mesh(geometry, material); m.userData.shared = true; m.applyMatrix4(P.C); inner.add(m); }
    return g;
  };
  /** n instances: set(i, worldMatrix) places a centred copy */
  const inst = (name, n, tint) => {
    const P = prep(name, tint), group = new THREE.Group(), ims = P.parts.map(({ geometry, material }) => { const m = new THREE.InstancedMesh(geometry, material, Math.max(1, n)); m.userData.shared = true; m.count = n; group.add(m); return m; });
    const t = new THREE.Matrix4();
    return { group, size: P.size, set(i, mx) { t.multiplyMatrices(mx, P.C); for (const m of ims) m.setMatrixAt(i, t); }, done() { for (const m of ims) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); } }, ims };
  };
  return { prep, mesh, inst, kit };
}
const _X90 = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2); // kit +Y (up) → our +Z (toward the camera)

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, s = 10) => new THREE.CylinderGeometry(a, b, h, s), sph = (r, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);

// ---------------------------------------------------------------- backdrop
function gasGiant() {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uSun: { value: new THREE.Vector3() } },
    vertexShader: 'varying vec3 vN, vP, vW; void main(){ vN = normalize(normalMatrix * normal); vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uTime; uniform vec3 uSun; varying vec3 vN, vP, vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += n2(p) * a; p = p * 2.03 + 7.1; a *= 0.5; } return s; }
      void main(){
        vec3 p = normalize(vP); float lat = asin(p.y), lon = atan(p.z, p.x);
        float t = uTime * 0.004;
        float warp = (fbm(vec2(lon * 2.5 + t * 5.0, lat * 7.0)) - 0.5) * 0.5 + (fbm(vec2(lon * 8.0 - t * 9.0, lat * 26.0)) - 0.5) * 0.18;
        float b = lat * 7.5 + warp * 1.6 + sin(lon * 3.0 + lat * 4.0) * 0.04;
        float zone = floor(b), f = fract(b), edge = smoothstep(0.0, 0.16, f) * smoothstep(1.0, 0.84, f);
        float hz = fract(sin(zone * 12.9898) * 43758.5453);
        vec3 cream = vec3(0.92, 0.85, 0.7), tan = vec3(0.78, 0.6, 0.4), rust = vec3(0.64, 0.35, 0.2), brown = vec3(0.42, 0.27, 0.17), pale = vec3(0.74, 0.76, 0.76);
        vec3 belt = mix(mix(tan, rust, smoothstep(0.3, 0.7, hz)), brown, smoothstep(0.75, 0.95, hz));
        vec3 light = mix(cream, pale, smoothstep(0.55, 0.9, hz));
        vec3 col = mod(zone, 2.0) < 1.0 ? light : belt;
        vec3 other = mod(zone, 2.0) < 1.0 ? belt : light;
        float turb = fbm(vec2(lon * 14.0 + t * 20.0 * (mod(zone, 2.0) - 0.5), lat * 40.0));
        col = mix(other, col, clamp(edge + (turb - 0.5) * 0.9, 0.0, 1.0));
        col *= 0.88 + (fbm(vec2(lon * 20.0 - t * 15.0, lat * 60.0)) - 0.5) * 0.25;
        // a great oval storm
        vec2 sp = vec2((lon - 0.9 - t * 2.0) * 1.7, (lat + 0.3) * 5.0); float sd = length(sp);
        float swirl = fbm(vec2(atan(sp.y, sp.x) * 1.5 + sd * 6.0 - uTime * 0.05, sd * 3.0));
        col = mix(col, mix(vec3(0.7, 0.3, 0.18), vec3(0.92, 0.7, 0.5), swirl), smoothstep(0.4, 0.22, sd));
        col = pow(col, vec3(2.2));
        vec3 N = normalize(vN), L = normalize((viewMatrix * vec4(uSun, 0.0)).xyz);
        float d = dot(N, L), lit = smoothstep(-0.15, 0.5, d);
        float rim = pow(1.0 - max(dot(N, vec3(0.0, 0.0, 1.0)), 0.0), 2.5);
        vec3 c = col * (0.015 + lit * 0.8) + vec3(0.25, 0.42, 0.85) * rim * (0.06 + lit * 0.5);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(sph(700, 96, 64), mat); m.rotation.z = 0.32; m.rotation.x = 0.18; return m;
}
function ringMesh() {
  const g = new THREE.RingGeometry(820, 1250, 160, 1);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uSun: { value: new THREE.Vector3() } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying float vR; varying vec3 vW; void main(){ vR = length(position.xy); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying float vR; varying vec3 vW; void main(){ float t = (vR - 820.0) / 430.0;
      float a = (0.5 + 0.5 * sin(t * 61.0)) * (0.6 + 0.4 * sin(t * 13.0 + 1.0)) * smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.85, t) * (1.0 - smoothstep(0.42, 0.47, t) * smoothstep(0.53, 0.48, t));
      gl_FragColor = vec4(vec3(0.62, 0.5, 0.38), a * 0.35); }`,
  });
  return new THREE.Mesh(g, mat);
}
function stars(n = 1800) {
  const r = rng(11), pos = new Float32Array(n * 3), sz = new Float32Array(n), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u); pos[i * 3] = Math.cos(a) * s * 2400; pos[i * 3 + 1] = u * 2400; pos[i * 3 + 2] = Math.sin(a) * s * 2400 - 600; sz[i] = 0.6 + Math.pow(r(), 6) * 3; const w = r(); _c.setRGB(0.8 + w * 0.2, 0.85 + w * 0.1, 1 - w * 0.25); col.set([_c.r, _c.g, _c.b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSz', new THREE.BufferAttribute(sz, 1)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute float aSz; attribute vec3 aCol; uniform float uTime, uPx; varying vec3 vC; void main(){ vC = aCol * (0.7 + 0.3 * sin(uTime * 1.3 + position.x * 0.07 + position.y * 0.05)); gl_PointSize = aSz * uPx * 1.6; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.0, d), 1.0); }' });
  const p = new THREE.Points(g, mat); p.frustumCulled = false; return p;
}
function glowTexture(stops) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [o, s] of stops) g.addColorStop(o, s); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

// ---------------------------------------------------------------- models
function salvager() {
  const suit = L(0x8a5634), suit2 = L(0x6a4228), white = L(0xe9e4da), grey = L(0x5a6068), visor = L(0xd8a040, { emissive: 0x3a2400 });
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, p = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); p.add(m); return m; };
  add(new THREE.CapsuleGeometry(0.3, 0.42, 4, 10), suit, 0, 0, 0);
  add(box(0.5, 0.18, 0.5), suit2, 0, -0.08, 0.02);
  add(sph(0.29, 16, 12), white, 0, 0.55, 0.02);
  add(new THREE.SphereGeometry(0.22, 16, 10, -1.2, 2.4, 0.7, 1.4), visor, 0, 0.56, 0.12);
  add(box(0.46, 0.6, 0.26), grey, 0, 0.08, -0.32);
  for (const sx of [-0.13, 0.13]) add(cyl(0.07, 0.1, 0.18, 8), L(0x33373c), sx, -0.3, -0.36);
  const limb = (x, y, rz, len) => { const p = new THREE.Group(); p.position.set(x, y, 0); p.rotation.z = rz; body.add(p); add(new THREE.CapsuleGeometry(0.1, len, 3, 8), suit, 0, -len / 2 - 0.05, 0, 0, 0, 0, p); add(sph(0.12, 8, 6), white, 0, -len - 0.13, 0, 0, 0, 0, p); return p; };
  const armL = limb(-0.36, 0.24, -0.5, 0.42), armR = limb(0.36, 0.24, 0.5, 0.42), legL = limb(-0.15, -0.38, -0.12, 0.5), legR = limb(0.15, -0.38, 0.12, 0.5);
  const plumeMat = new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
  const plumes = [-0.13, 0.13].map((sx) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1, 10, 1, true), plumeMat); m.position.set(sx, -0.4, -0.36); m.rotation.x = Math.PI; body.add(m); return m; });
  return { g, body, armL, armR, legL, legR, plumes };
}
/** Swap the salvager's suit for Kenney's astronautA: same size, facing the camera, plumes kept. */
function kitSalvager(player, kit) {
  for (const c of [...player.body.children]) if (!player.plumes.includes(c)) player.body.remove(c);
  const a = kit.clone('astronaut');
  a.traverse((o) => { if (o.isMesh) o.material = kmat(o.material); });
  const b = new THREE.Box3().setFromObject(a), c = b.getCenter(new THREE.Vector3()), h = b.getSize(new THREE.Vector3()).y, S = 1.9 / h;
  const w = new THREE.Group(); w.rotation.y = Math.PI; w.scale.setScalar(S); a.position.set(-c.x, -c.y, -c.z); w.add(a); player.body.add(w);
  const n = (k) => a.getObjectByName(k);
  Object.assign(player, { kit: true, armL: n('armLeft'), armR: n('armRight'), legL: n('legLeft'), legR: n('legRight') });
}
const CARGO_GEO = {};
function cargoGeo(type) {
  if (CARGO_GEO[type]) return CARGO_GEO[type];
  let g;
  if (type === 'crate') g = painted([[box(1.15, 1.15, 1.15), 0xd8812a], [box(1.2, 0.18, 1.2), 0x2a3036, [0, 0.5, 0]], [box(1.2, 0.18, 1.2), 0x2a3036, [0, -0.5, 0]], [box(0.18, 1.2, 1.2), 0x2a3036, [0.5, 0, 0]], [box(0.18, 1.2, 1.2), 0x2a3036, [-0.5, 0, 0]], [box(0.5, 0.5, 0.05), 0xf2e6c8, [0, 0, 0.6]]]);
  else if (type === 'tank') g = painted([[cyl(0.62, 0.62, 1.5, 16), 0xc83a2e], [sph(0.62, 16, 8), 0xc83a2e, [0, 0.75, 0]], [sph(0.62, 16, 8), 0xc83a2e, [0, -0.75, 0]], [cyl(0.64, 0.64, 0.18, 16), 0xe8e4da, [0, 0.35, 0]], [cyl(0.64, 0.64, 0.18, 16), 0xe8e4da, [0, -0.35, 0]], [cyl(0.15, 0.18, 0.3, 8), 0x6a6e72, [0, 1.42, 0]]]);
  else if (type === 'core') g = painted([[cyl(0.85, 0.85, 1.7, 8), 0x4a525a], [cyl(0.95, 0.95, 0.28, 8), 0x2a3036, [0, 0.78, 0]], [cyl(0.95, 0.95, 0.28, 8), 0x2a3036, [0, -0.78, 0]], [cyl(0.88, 0.88, 0.22, 16), 0x5ff0ff, [0, 0.3, 0]], [cyl(0.88, 0.88, 0.22, 16), 0x5ff0ff, [0, -0.3, 0]], [box(0.3, 1.9, 0.3), 0xf2c230, [0.8, 0, 0]]]);
  else g = painted([[cyl(0.32, 0.32, 0.5, 12), 0xd0d4d8], [sph(0.36, 10, 6), 0x6ad86a, [0, 0, 0]], [box(0.8, 0.08, 0.08), 0xd0d4d8, [0, 0.28, 0]]]);
  return (CARGO_GEO[type] = g);
}

export function createRender(renderer, scene, camera) {
  const root = new THREE.Group(); scene.add(root);
  const hemi = new THREE.HemisphereLight(0x8aa8d8, 0x7a4a2a, 0.55), sun = new THREE.DirectionalLight(0xfff0dc, 2.6); scene.add(hemi, sun, sun.target);
  const planet = gasGiant(); planet.scale.setScalar(0.92); planet.position.set(-160, -540, -1700); scene.add(planet);
  const ring = ringMesh(); ring.position.copy(planet.position); ring.scale.setScalar(0.92); ring.rotation.set(-1.25, 0.15, 0.32); scene.add(ring);
  const starPts = stars(); scene.add(starPts);
  const sunTex = glowTexture([[0, 'rgba(255,255,255,1)'], [0.12, 'rgba(255,246,220,.95)'], [0.35, 'rgba(255,200,120,.35)'], [1, 'rgba(255,140,60,0)']]);
  const sunSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sunSpr.scale.set(420, 420, 1); scene.add(sunSpr);
  const sunCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: 0xffffff })); sunCore.scale.set(120, 120, 1); scene.add(sunCore);
  const sparkTex = glowTexture([[0, 'rgba(255,255,255,1)'], [0.3, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,0)']]);
  let built = null; // the sim last built, so setKit can rebuild with the models
  const mats = { hull: L(0xb8bcc0, { vertexColors: true }), metal: L(0x7a8088, { vertexColors: true }), rock: L(0x8a7a6a, { flatShading: true }), cargo: L(0xffffff, { vertexColors: true }), deb: L(0x8a8478, { vertexColors: true, flatShading: true }) };
  const cargoMats = { core: L(0xffffff, { vertexColors: true, emissive: 0x0a2a30 }), capsule: L(0xffffff, { vertexColors: true, emissive: 0x0a1a0a }), glow: new THREE.MeshBasicMaterial({ color: 0x5ff0ff }) };
  // dynamic pools
  const player = salvager(); player.g.scale.setScalar(1.45); root.add(player.g);
  const sparkGeo = new THREE.BufferGeometry(), SP = 300, spPos = new Float32Array(SP * 3), spCol = new Float32Array(SP * 3), spSz = new Float32Array(SP);
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3)); sparkGeo.setAttribute('aCol', new THREE.BufferAttribute(spCol, 3)); sparkGeo.setAttribute('aSz', new THREE.BufferAttribute(spSz, 1));
  const sparkMat = new THREE.ShaderMaterial({ uniforms: { uTex: { value: sparkTex }, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec3 aCol; attribute float aSz; uniform float uPx; varying vec3 vC; void main(){ vC = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSz * uPx * 300.0 / -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D uTex; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * texture2D(uTex, gl_PointCoord).a, 1.0); }' });
  const sparkPts = new THREE.Points(sparkGeo, sparkMat); sparkPts.frustumCulled = false; root.add(sparkPts);
  const sparks = []; for (let i = 0; i < SP; i++) sparks.push({ on: false });
  function burst(x, y, n, hex, sp = 3, life = 0.8, size = 0.25) { _c.setHex(hex); for (let k = 0; k < n; k++) { const s = sparks.find((q) => !q.on); if (!s) return; const a = Math.random() * TAU, v = sp * (0.3 + Math.random()); Object.assign(s, { on: true, x, y, z: (Math.random() - 0.5) * 0.6, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: (Math.random() - 0.5) * v * 0.4, t: 0, life: life * (0.5 + Math.random() * 0.8), r: _c.r, g: _c.g, b: _c.b, s: size * (0.6 + Math.random() * 0.8) }); } }
  // tether ribbons
  const TN = 28, tethers = [];
  const tetherMat = new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'attribute float aU; attribute float aV; varying float vU, vV; void main(){ vU = aU; vV = aV; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uTime; varying float vU, vV; void main(){ float core = smoothstep(1.0, 0.0, abs(vV)); float pulse = 0.6 + 0.4 * sin(vU * 40.0 - uTime * 12.0); vec3 c = mix(vec3(0.2, 0.8, 1.0), vec3(0.9, 1.0, 1.0), core * core) * (core * 1.3 + 0.15) * (0.8 + pulse * 0.4); gl_FragColor = vec4(c, 1.0); }' });
  for (let k = 0; k < 3; k++) {
    const g = new THREE.BufferGeometry(), pos = new Float32Array((TN + 1) * 2 * 3), au = new Float32Array((TN + 1) * 2), av = new Float32Array((TN + 1) * 2), idx = [];
    for (let i = 0; i <= TN; i++) { au[i * 2] = au[i * 2 + 1] = i / TN; av[i * 2] = -1; av[i * 2 + 1] = 1; if (i < TN) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aU', new THREE.BufferAttribute(au, 1)); g.setAttribute('aV', new THREE.BufferAttribute(av, 1)); g.setIndex(idx);
    const m = new THREE.Mesh(g, tetherMat); m.frustumCulled = false; m.visible = false; m.renderOrder = 3; root.add(m); tethers.push(m);
  }
  const drone = new THREE.Group(); { const b = new THREE.Mesh(painted([[box(0.7, 0.3, 0.7), 0xe8e4da], [cyl(0.25, 0.25, 0.12, 10), 0x2a3036, [0.45, 0.1, 0]], [cyl(0.25, 0.25, 0.12, 10), 0x2a3036, [-0.45, 0.1, 0]], [sph(0.1), 0xff5a3a, [0, 0.2, 0.3]]]), mats.cargo); b.rotation.x = 0.6; drone.add(b); drone.visible = false; root.add(drone); }
  const tracTex = glowTexture([[0, 'rgba(120,230,255,.9)'], [1, 'rgba(120,230,255,0)']]);
  const aimRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.05, 32), new THREE.MeshBasicMaterial({ color: 0x7fe8ff, transparent: true, opacity: 0.7, depthWrite: false })); aimRing.visible = false; root.add(aimRing);
  const velArrow = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.12).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ color: 0x9ff0ff, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })); root.add(velArrow);
  const velHead = new THREE.Mesh(new THREE.CircleGeometry(0.22, 3), velArrow.material); root.add(velHead);
  const rangeRing = new THREE.Mesh(new THREE.RingGeometry(14.85, 15, 96), new THREE.MeshBasicMaterial({ color: 0x7fe8ff, transparent: true, opacity: 0.12, depthWrite: false })); root.add(rangeRing);

  /** Containers from the kits, sized like the shapes they replace; null keeps ours (the seed capsule). */
  function kitCargo(type) {
    if (type === 'crate') return K.mesh('crate', 2.25);
    if (type === 'tank') return K.mesh('tank', 2.05, 0xff6a4a);
    if (type === 'core') { const g = K.mesh('core', 3.1); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.1, 6, 20), cargoMats.glow); ring.rotation.x = Math.PI / 2; ring.position.y = -0.15; g.add(ring); return g; }
    return null;
  }
  /** Station modules bolted onto the ship around the docking bay (ship space: +x out of the bay, +z toward the camera). */
  function shipModules(ship, BW, BD) {
    const put = (o, x, y, z, rz = 0) => { o.position.set(x, y, z); o.quaternion.setFromAxisAngle(_v.set(0, 0, 1), rz).multiply(_X90); ship.add(o); return o; };
    const side = BW / 2 + 2.25, cn = 3, I = K.inst('corridor', cn * 2);
    for (let i = 0; i < cn * 2; i++) { const sy = i < cn ? 1 : -1, k = i % cn; _q.setFromAxisAngle(_v.set(0, 0, 1), 0).multiply(_X90); I.set(i, _m.compose(_v.set(-0.9 - k * 1.7, sy * side, 1.3 + 0.85), _q, _s.set(1.7, 1.7, 2.6))); }
    I.done(); ship.add(I.group);
    put(K.mesh('hangar', 2.1), -BD - 3.6, 0, 1.0 + 1.05, -Math.PI / 2);
    put(K.mesh('dish', 2.6), -14.2, BW / 2 + 2.6, 1.0 + 1.4, 0.6);
    const G2 = K.inst('generator', 2); _q.setFromAxisAngle(_v.set(0, 0, 1), Math.PI / 2).multiply(_X90);
    [-(BW / 2 + 2.2), -(BW / 2 - 0.6)].forEach((y, i) => G2.set(i, _m.compose(_v.set(-14.6, y, 1.55), _q, _s.setScalar(2.6)))); G2.done(); ship.add(G2.group);
  }
  /** Use the Kenney models from now on (and rebuild the level on screen with them). */
  function setKit(kit) {
    K = makeKit(kit); kitSalvager(player, kit);
    const d = K.mesh('drone', 0.75); d.rotation.x = Math.PI / 2; drone.clear(); drone.add(d);
    if (built) build(built);
  }
  let lvl = null; // per-level objects
  function clearLevel() { if (!lvl) return; lvl.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); else if (o.geometry && !o.userData.shared) o.geometry.dispose(); }); lvl.group.removeFromParent(); lvl = null; }
  function build(S) {
    clearLevel(); built = S;
    const group = new THREE.Group(); root.add(group); lvl = { group, cargo: [], debris: null, arms: [], wires: [], jets: [], shadow: null };
    const f = S.flare, sunDir = f ? new THREE.Vector3(f.sx, f.sy, 0.55).normalize() : new THREE.Vector3(0.55, 0.45, 0.7).normalize();
    U.uSun.value.copy(sunDir); sun.position.copy(sunDir).multiplyScalar(50); planet.material.uniforms.uSun.value.copy(sunDir);
    sunSpr.position.copy(sunDir).multiplyScalar(1500).add(_v.set(0, 0, -300)); sunCore.position.copy(sunSpr.position);
    // the salvage ship around the bay
    const B = S.bay, BW = B.BW, BD = B.BD, parts = [];
    const hullC = 0xb9bec4, dark = 0x3a4048, stripe = 0xe0782a;
    parts.push([box(16 - BD, BW + 9, 3.2), hullC, [-(BD + (16 - BD) / 2), 0, -0.6]]);
    for (const sy of [-1, 1]) { parts.push([box(BD + 0.2, 4.5, 2.6), hullC, [-BD / 2 + 0.1, sy * (BW / 2 + 2.25), 0]]); parts.push([box(0.5, 4.5, 2.7), stripe, [0.1, sy * (BW / 2 + 2.25), 0]]); parts.push([box(BD, 0.4, 2.2), dark, [-BD / 2, sy * (BW / 2 + 0.2), 0]]); }
    parts.push([box(0.6, BW + 0.8, 2.6), dark, [-BD - 0.3, 0, 0]]);
    for (let i = 0; i < 8; i++) parts.push([box(0.5, 0.25, 0.1), 0xfff0b0, [-6 - i * 1.4, BW / 2 + 3.4, 1.0]]);
    for (const sy of [-1, 1]) { parts.push([cyl(1.1, 1.5, 2.6, 12), 0x5a6068, [-17.6, sy * 4.2, -0.4], [0, 0, Math.PI / 2]]); }
    parts.push([cyl(0.08, 0.08, 6, 6), 0x9aa0a8, [-12, BW / 2 + 7, 0]], [sph(0.3), 0xff5a3a, [-12, BW / 2 + 10, 0]]);
    parts.push([box(10, 3, 1.4), 0x8a9098, [-11, 0, 1.6]], [box(6, 1.2, 0.4), 0x2a6a8a, [-11, 0, 2.35]]);
    parts.push([box(16 - BD, 1.2, 3.3), 0x6a7078, [-(BD + (16 - BD) / 2), -(BW / 2 + 3.8), -0.55]], [box(16 - BD, 1.2, 3.3), 0x6a7078, [-(BD + (16 - BD) / 2), BW / 2 + 3.8, -0.55]]);
    if (!K) for (let i = 0; i < 4; i++) parts.push([box(2.2, 0.12, 4.6), 0x2a3440, [-7.5 - i * 2.4, 0, 2.6], [0.25, 0, 0]]); // fins (the hangar module sits here with the models)
    parts.push([sph(0.25), 0xff3a2a, [0.2, BW / 2 + 4.4, 1.2]], [sph(0.25), 0x3aff6a, [0.2, -BW / 2 - 4.4, 1.2]]);
    for (let i = 0; i < 6; i++) parts.push([box(0.4, 0.4, 0.1), 0xbff0ff, [-1.2 - i * 0.8, -(BW / 2 + 3.4), 1.3]]);
    const shipGeo = painted(parts), ship = new THREE.Mesh(shipGeo, mats.hull); ship.position.set(B.x, B.y, 0); ship.rotation.z = B.ang; group.add(ship);
    if (K) shipModules(ship, BW, BD);
    for (const sy of [-1, 1]) { const g = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.7, 3, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); g.position.set(-19.4, sy * 4.2, -0.4); g.rotation.z = Math.PI / 2; ship.add(g); }
    // tractor beam fan in front of the mouth
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uTime; varying vec2 vUv; void main(){ float x = vUv.x, w = 0.32 + x * 0.68; float y = abs(vUv.y - 0.5) * 2.0 / w; float a = smoothstep(1.0, 0.6, y) * smoothstep(1.0, 0.75, x) * (0.35 + 0.65 * smoothstep(0.0, 0.1, x)); float st = 0.55 + 0.45 * sin(x * 30.0 + uTime * 6.0); gl_FragColor = vec4(vec3(0.35, 0.85, 1.0) * a * st * 0.3, 1.0); }' }));
    beam.scale.set(11, 2 * (3.2 + 10.5 * 0.22), 1); beam.position.set(B.x + B.ux * 4.5, B.y + B.uy * 4.5, -0.2); beam.rotation.z = B.ang; group.add(beam);
    const bayGlow = new THREE.Mesh(new THREE.PlaneGeometry(BD, BW - 0.4), new THREE.MeshBasicMaterial({ color: 0x2a8ab0, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false })); bayGlow.position.set(B.x - B.ux * BD / 2, B.y - B.uy * BD / 2, -0.9); bayGlow.rotation.z = B.ang; group.add(bayGlow);
    // walls (girders), rocks, arms, wires, jets
    const wparts = [];
    for (const s of S.segs) {
      if (!s.wall) continue;
      const len = Math.hypot(s.bx - s.ax, s.by - s.ay), a = Math.atan2(s.by - s.ay, s.bx - s.ax), cx = (s.ax + s.bx) / 2, cy = (s.ay + s.by) / 2;
      wparts.push([box(len, s.r * 1.6, 1.2), 0x8a8f96, [cx, cy, 0], [0, 0, a]]);
      for (let i = 0; i < Math.floor(len / 1.4); i++) { const t = (i + 0.5) / Math.floor(len / 1.4) - 0.5; wparts.push([box(0.12, s.r * 2.2, 1.3), 0xc07a2a, [cx + Math.cos(a) * t * len, cy + Math.sin(a) * t * len, 0], [0, 0, a + 0.7]]); }
    }
    if (K) { // girders as runs of Kenney truss cubes, as thick as their collision radius
      const ws = S.segs.filter((s) => s.wall), runs = ws.map((s) => { const len = Math.hypot(s.bx - s.ax, s.by - s.ay); return { s, len, n: Math.max(1, Math.round(len / (s.r * 2.2))) }; });
      const tot = runs.reduce((a, r2) => a + r2.n, 0);
      if (tot) { const I = K.inst('truss', tot); let i = 0; for (const { s, len, n } of runs) { const a = Math.atan2(s.by - s.ay, s.bx - s.ax); _q.setFromAxisAngle(_v.set(0, 0, 1), a).multiply(_X90); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; I.set(i++, _m.compose(_v.set(s.ax + (s.bx - s.ax) * t, s.ay + (s.by - s.ay) * t, 0), _q, _s.set(len / n * 1.02, 1.3, s.r * 1.9))); } } I.done(); group.add(I.group); }
    } else if (wparts.length) group.add(new THREE.Mesh(painted(wparts), mats.metal));
    const rk = new THREE.IcosahedronGeometry(1, 2), nz = noise2(5), rp = rk.attributes.position;
    for (let i = 0; i < rp.count; i++) { _v.fromBufferAttribute(rp, i); const k = 1 + nz.fbm(_v.x * 1.6 + 3, _v.y * 1.6 + _v.z, 3) * 0.35; rp.setXYZ(i, _v.x * k, _v.y * k, _v.z * k); }
    rk.computeVertexNormals();
    if (K) { // Kenney rocks, footprint fitted to the collision circle, top toward the camera
      const RK = ['meteor', 'rockA', 'rockB', 'rockC'], rocks = S.circles.filter((c) => !c.hub), by = RK.map((n, i) => rocks.filter((c, k) => k % RK.length === i));
      by.forEach((list, i) => { if (!list.length) return; const I = K.inst(RK[i], list.length), z = I.size; list.forEach((c, k) => { const s = (2.1 * c.r) / Math.max(z.x, z.z); _q.setFromAxisAngle(_v.set(0, 0, 1), c.x * 1.7 + c.y).multiply(_X90); I.set(k, _m.compose(_v.set(c.x, c.y, 0), _q, _s.set(s, s * (RK[i] === 'meteor' ? 1 : 1.5), s))); }); I.done(); group.add(I.group); });
    } else for (const c of S.circles) {
      if (c.hub) continue;
      const m = new THREE.Mesh(rk, mats.rock); m.userData.shared = true; m.position.set(c.x, c.y, 0); m.scale.setScalar(c.r); m.rotation.set(c.x, c.y, 0); group.add(m);
    }
    for (const a of S.arms) {
      const g = new THREE.Group(); g.position.set(a.x, a.y, 0);
      const hub = new THREE.Mesh(painted([[cyl(1.3, 1.3, 1.6, 16), 0x8a9098, [0, 0, 0], [Math.PI / 2, 0, 0]], [cyl(0.6, 0.6, 2, 12), 0xe0782a, [0, 0, 0], [Math.PI / 2, 0, 0]]]), mats.metal); g.add(hub);
      const arm = new THREE.Group(); g.add(arm);
      const ap = []; for (let i = 0; i < a.n; i++) { const ang = (i / a.n) * TAU; const L2 = a.len - a.hub; ap.push([box(L2, 0.7, 0.8), 0x9aa0a8, [Math.cos(ang) * (a.hub + L2 / 2), Math.sin(ang) * (a.hub + L2 / 2), 0], [0, 0, ang]]); for (let k = 0; k < 4; k++) ap.push([box(0.12, 0.95, 0.9), 0xf2c230, [Math.cos(ang) * (a.hub + (k + 0.5) * L2 / 4), Math.sin(ang) * (a.hub + (k + 0.5) * L2 / 4), 0], [0, 0, ang + 0.6]]); ap.push([sph(0.35), 0xff4a3a, [Math.cos(ang) * a.len, Math.sin(ang) * a.len, 0.4]]); }
      if (K) { // each spoke a run of Kenney truss cubes; the red tip lights stay
        const L2 = a.len - a.hub, n = Math.max(1, Math.round(L2 / 1.1)), I = K.inst('truss', a.n * n); let i = 0;
        for (let k2 = 0; k2 < a.n; k2++) { const ang = (k2 / a.n) * TAU; _q.setFromAxisAngle(_v.set(0, 0, 1), ang).multiply(_X90); for (let k = 0; k < n; k++) { const d = a.hub + (k + 0.5) * L2 / n; I.set(i++, _m.compose(_v.set(Math.cos(ang) * d, Math.sin(ang) * d, 0), _q, _s.set(L2 / n * 1.02, 0.9, a.r * 2))); } }
        I.done(); arm.add(I.group);
        arm.add(new THREE.Mesh(painted(ap.filter((p) => p[1] === 0xff4a3a)), mats.metal));
      } else arm.add(new THREE.Mesh(painted(ap), mats.metal));
      group.add(g); lvl.arms.push({ a, arm });
    }
    for (const w of S.wires) {
      const len = Math.hypot(w.bx - w.ax, w.by - w.ay), ang = Math.atan2(w.by - w.ay, w.bx - w.ax);
      const g = new THREE.Group(); g.position.set((w.ax + w.bx) / 2, (w.ay + w.by) / 2, 0); g.rotation.z = ang;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 8), new THREE.MeshBasicMaterial({ color: 0x40e0ff })); tube.rotation.z = Math.PI / 2; g.add(tube);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.6), new THREE.MeshBasicMaterial({ map: tracTex, color: 0x80f0ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(glow);
      for (const s of [-1, 1]) { const py = new THREE.Mesh(painted([[box(0.9, 0.9, 1.4), 0x4a5058], [box(0.5, 0.5, 1.5), 0xf2c230]]), mats.metal); py.position.x = (s * len) / 2; g.add(py); }
      group.add(g); lvl.wires.push({ w, tube, glow, len });
    }
    for (const j of S.jets) {
      const g = new THREE.Group(); g.position.set(j.x, j.y, 0); g.rotation.z = Math.atan2(j.dy, j.dx);
      g.add(new THREE.Mesh(painted([[cyl(0.5, 0.9, 1.2, 12), 0x6a7078, [0, 0, 0], [0, 0, -Math.PI / 2]], [box(1.6, 1.6, 1.2), 0x4a5058, [-0.9, 0, 0]]]), mats.metal));
      const cone = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uOn: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform float uTime, uOn; varying vec2 vUv; void main(){ float x = vUv.x, w = 0.12 + x * 0.88, y = abs(vUv.y - 0.5) * 2.0 / w; float a = smoothstep(1.0, 0.3, y) * (1.0 - x) * (0.6 + 0.4 * sin(x * 24.0 - uTime * 18.0)); gl_FragColor = vec4(vec3(0.85, 0.95, 1.0) * a * 0.22 * uOn, 1.0); }' }));
      cone.scale.set(j.len, j.len * 0.64 + 1.6, 1); cone.position.x = j.len / 2 + 0.5; g.add(cone); group.add(g); lvl.jets.push({ j, cone });
    }
    // flare shadows: dark wedges cast away from the sun by the ship and rocks
    if (f) {
      const pos = [], push = (ax, ay, bx, by) => { const L2 = 90; pos.push(ax, ay, 0, bx, by, 0, bx - f.sx * L2, by - f.sy * L2, 0, ax, ay, 0, bx - f.sx * L2, by - f.sy * L2, 0, ax - f.sx * L2, ay - f.sy * L2, 0); };
      for (const c of S.circles) { const px = -f.sy * c.r, py = f.sx * c.r; push(c.x + px, c.y + py, c.x - px, c.y - py); }
      const H = S.hull; for (let i = 0; i < 4; i++) { const a = H[i], b = H[(i + 1) % 4]; push(a[0], a[1], b[0], b[1]); }
      for (const s of S.segs) if (s.wall) push(s.ax, s.ay, s.bx, s.by);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x02030a, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide })); m.position.z = -1.6; m.renderOrder = -1; group.add(m); lvl.shadow = m;
      const haze = new THREE.Mesh(new THREE.CircleGeometry(S.net.r, 64), new THREE.MeshBasicMaterial({ color: 0x3a2410, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })); haze.position.set(S.net.x, S.net.y, -1.8); haze.renderOrder = -2; group.add(haze); lvl.haze = haze;
    }
    // a faint navigation grid on the orbital plane, so drift is easy to read
    { const pts = [], R2 = S.net.r; for (let x = -R2; x <= R2; x += 4) for (let y = -R2; y <= R2; y += 4) if (x * x + y * y < R2 * R2) pts.push(S.net.x + x, S.net.y + y, -0.6);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const grid = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x5a7aa8, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false })); group.add(grid); lvl.grid = grid; }
    // the containment net
    const net = lvl.net = new THREE.Mesh(new THREE.RingGeometry(S.net.r - 0.08, S.net.r + 0.08, 160), new THREE.MeshBasicMaterial({ color: 0x5fb8d8, transparent: true, opacity: 0.18, depthWrite: false })); net.position.set(S.net.x, S.net.y, -0.5); group.add(net);
    // cargo and debris
    for (const b of S.bodies) if (b.kind === 'cargo') { const m = (K && kitCargo(b.type)) || new THREE.Mesh(cargoGeo(b.type), cargoMats[b.type] || mats.cargo); m.userData.shared = true; if (!m.isGroup) m.scale.setScalar(1.15); group.add(m); lvl.cargo.push({ b, m, t: Math.random() * 9 }); }
    const deb = S.bodies.filter((b) => b.kind === 'debris');
    if (deb.length && K) { // tumbling Kenney meteors, with every third piece a broken-off truss
      const rocks = deb.filter((b, i) => i % 3 !== 2), scrap = deb.filter((b, i) => i % 3 === 2), I = [K.inst('meteor', rocks.length), K.inst('truss', scrap.length)];
      for (const x of I) { group.add(x.group); for (const m of x.ims) m.frustumCulled = false; }
      lvl.debris = { kit: true, sets: [[I[0], rocks, 2.2 / Math.max(I[0].size.x, I[0].size.z)], [I[1], scrap, 1.45]] };
    } else if (deb.length) {
      const dg = painted([[new THREE.IcosahedronGeometry(1, 0), 0x8a8478, [0, 0, 0], [0, 0, 0], [1, 0.7, 0.85]], [box(1.2, 0.15, 0.9), 0x9aa0a8, [0.2, 0.6, 0]]]);
      const im = new THREE.InstancedMesh(dg, mats.deb, deb.length); im.frustumCulled = false; group.add(im); lvl.debris = { im, list: deb };
    }
    camInit = false;
  }
  // ---------------------------------------------------------------- per frame
  let camInit = false; const cam = { x: 0, y: 0, z: 40 };
  function update(S, dt, view) {
    U.uTime.value += dt;
    const P = S.player, f = S.flare;
    // camera: follow the salvager and keep tethered cargo in view
    let minx = P.x, maxx = P.x, miny = P.y, maxy = P.y;
    for (const t of S.tethers) { minx = Math.min(minx, t.b.x); maxx = Math.max(maxx, t.b.x); miny = Math.min(miny, t.b.y); maxy = Math.max(maxy, t.b.y); }
    const lead = 1.2; let tx = (minx + maxx) / 2 + P.vx * lead, ty = (miny + maxy) / 2 + P.vy * lead;
    if (view.overview) { tx = S.bay.x + 15; ty = S.bay.y - 3; }
    const asp = camera.aspect, spread = Math.max((maxx - minx) / Math.max(asp, 0.6), maxy - miny), tz = view.overview ? S.net.r * 1.75 * (asp < 1 ? 1.7 : 1) : clamp(27 + spread * 1.1, 27, 58) * (asp < 1 ? 1.55 : asp < 1.4 ? 1.2 : 1) * (view.zoom || 1);
    if (!camInit) { cam.x = tx; cam.y = ty; cam.z = tz; camInit = true; }
    const k = 1 - Math.exp(-2.4 * dt); cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k; cam.z += (tz - cam.z) * (1 - Math.exp(-1.2 * dt));
    camera.position.set(cam.x, cam.y - cam.z * 0.24, cam.z); camera.lookAt(cam.x, cam.y, 0);
    starPts.position.set(cam.x * 0.9, cam.y * 0.9, 0);
    // salvager pose: head leads the thrust, plumes scale with it
    const th = Math.hypot(S.thrustX || 0, S.thrustY || 0);
    if (th > 0.05) player.body.userData.ang = Math.atan2(S.thrustY, S.thrustX) - Math.PI / 2;
    const want = player.body.userData.ang ?? 0, cur = player.g.rotation.z; let d = ((want - cur + Math.PI) % TAU + TAU) % TAU - Math.PI;
    player.g.rotation.z = cur + d * (1 - Math.exp(-5 * dt)); player.g.position.set(P.x, P.y, 0.2);
    player.body.rotation.y = Math.sin(U.uTime.value * 0.7) * 0.3; player.body.rotation.x = 0.25 + Math.sin(U.uTime.value * 0.5) * 0.08;
    for (const p of player.plumes) { const s = th > 0.05 ? 0.6 + th * 1.4 + Math.random() * 0.25 : 0; p.scale.set(1, Math.max(0.001, s), 1); p.position.y = -0.4 - s * 0.5; p.visible = s > 0; }
    if (th > 0.05 && Math.random() < 0.5) { const s = sparks.find((q) => !q.on); if (s) { const bx = -S.thrustX, by = -S.thrustY; Object.assign(s, { on: true, x: P.x + bx * 0.7, y: P.y + by * 0.7, z: 0, vx: bx * 5 + (Math.random() - 0.5), vy: by * 5 + (Math.random() - 0.5), vz: 0, t: 0, life: 0.35, r: 0.6, g: 0.85, b: 1, s: 0.3 }); } }
    if (player.kit) { const sw = Math.sin(U.uTime.value * 1.1) * 0.15; player.armL.rotation.x = S.tethers.length ? -1.9 : -0.25 + sw; player.armL.rotation.z = -0.25; player.armR.rotation.x = -0.25 - sw; player.armR.rotation.z = 0.25; player.legL.rotation.x = 0.15 + sw; player.legR.rotation.x = -0.1 - sw; }
    else { player.armL.rotation.z = -0.5 + (S.tethers.length ? -0.9 : 0); player.armR.rotation.z = 0.5; }
    // cargo and debris
    for (const c of lvl.cargo) { const b = c.b; c.m.visible = b.alive; if (!b.alive) continue; c.t += dt; c.m.position.set(b.x, b.y, Math.sin(c.t * 0.6) * 0.15); c.m.rotation.set(c.t * 0.21, c.t * 0.13, b.a); }
    if (lvl.debris && lvl.debris.kit) for (const [I, list, k] of lvl.debris.sets) { list.forEach((b, i) => { I.set(i, _m.compose(_v.set(b.x, b.y, 0), _q.setFromEuler(_e.set(b.a * 0.7, b.a * 0.4, b.a)), _s.setScalar(b.alive ? b.r * k : 0))); }); for (const m of I.ims) m.instanceMatrix.needsUpdate = true; }
    else if (lvl.debris) { const { im, list } = lvl.debris; list.forEach((b, i) => { _m.compose(_v.set(b.x, b.y, 0), _q.setFromEuler(_e.set(b.a * 0.7, b.a * 0.4, b.a)), _s.setScalar(b.alive ? b.r : 0)); im.setMatrixAt(i, _m); }); im.instanceMatrix.needsUpdate = true; }
    for (const a of lvl.arms) a.arm.rotation.z = a.a.ph + a.a.w * S.t;
    for (const w of lvl.wires) { const on = w.w.live, warn = w.w.warn && Math.sin(U.uTime.value * 30) > 0; w.tube.material.color.setHex(on ? 0xe8ffff : warn ? 0x60a8c0 : 0x1a4a5a); w.glow.material.opacity = on ? 0.6 + Math.random() * 0.4 : warn ? 0.2 : 0.04; if (on && Math.random() < dt * 8) { const t = Math.random() - 0.5; burst(w.w.ax + (w.w.bx - w.w.ax) * (t + 0.5), w.w.ay + (w.w.by - w.w.ay) * (t + 0.5), 3, 0xbff8ff, 3, 0.3, 0.2); } }
    for (const j of lvl.jets) j.cone.material.uniforms.uOn.value = j.j.on ? 1 : 0;
    // tethers: taut ribbons, wobbly when slack
    const ropes = S.tethers.map((t) => [t.b.x, t.b.y, t.L]); if (S.drone && S.drone.phase === 'tow') ropes.push([S.drone.b.x, S.drone.b.y, 0, S.drone.x, S.drone.y]);
    tethers.forEach((m, k2) => {
      const r = ropes[k2]; m.visible = !!r; if (!r) return;
      const ax = r[3] ?? P.x, ay = r[4] ?? P.y, bx = r[0], by = r[1], len = Math.hypot(bx - ax, by - ay) || 1, slack = r[2] ? Math.max(0, r[2] - len) : 0;
      const nx = -(by - ay) / len, ny = (bx - ax) / len, pos = m.geometry.attributes.position.array, w = 0.09;
      for (let i = 0; i <= TN; i++) { const t = i / TN, wob = Math.sin(t * Math.PI) * (Math.sin(t * 9 + U.uTime.value * 3) * Math.min(slack, 3) * 0.25 + Math.min(slack, 4) * 0.2); const x = ax + (bx - ax) * t + nx * wob, y = ay + (by - ay) * t + ny * wob; pos.set([x - nx * w, y - ny * w, 0.1, x + nx * w, y + ny * w, 0.1], i * 6); }
      m.geometry.attributes.position.needsUpdate = true;
    });
    drone.visible = !!S.drone; if (S.drone) { drone.position.set(S.drone.x, S.drone.y, 0.4); drone.rotation.z = Math.sin(U.uTime.value * 3) * 0.2; }
    // aim reticle and tether range
    aimRing.visible = !!view.aim; if (view.aim) { aimRing.position.set(view.aim.x, view.aim.y, 0.2); aimRing.scale.setScalar(view.aimHit ? 1.3 : 0.7); aimRing.material.color.setHex(view.aimHit ? 0x9fffd0 : 0x7fe8ff); }
    rangeRing.position.set(P.x, P.y, -0.1); rangeRing.material.opacity = view.aim ? 0.2 : 0.07; rangeRing.visible = !view.overview;
    lvl.net.visible = lvl.grid.visible = !view.overview;
    const sp = Math.hypot(P.vx, P.vy), va = Math.min(6, sp * 1.1); velArrow.visible = velHead.visible = sp > 0.15 && !view.overview;
    if (velArrow.visible) { const a = Math.atan2(P.vy, P.vx); velArrow.position.set(P.x + Math.cos(a) * 1.1, P.y + Math.sin(a) * 1.1, 0.3); velArrow.rotation.z = a; velArrow.scale.set(va, 1, 1); velHead.position.set(P.x + Math.cos(a) * (1.1 + va), P.y + Math.sin(a) * (1.1 + va), 0.3); velHead.rotation.z = a; velArrow.material.opacity = Math.min(0.6, sp * 0.3); }
    // sun glare swells before and during a flare; shadows deepen
    const flareK = !f ? 0 : f.phase === 'active' ? 1 : f.phase === 'warn' ? 0.35 + 0.25 * Math.sin(U.uTime.value * 6) : 0;
    sunSpr.scale.setScalar(420 + flareK * 900); sunSpr.material.color.setRGB(1, 1 - flareK * 0.25, 1 - flareK * 0.5);
    sun.intensity = 2.6 + flareK * 2.5; if (lvl.haze) { lvl.haze.material.color.setRGB(0.13 + flareK * 0.45, 0.075 + flareK * 0.22, 0.03 + flareK * 0.05); }
    // sparks
    let n = 0;
    for (const s of sparks) { if (!s.on) continue; s.t += dt; if (s.t > s.life) { s.on = false; continue; } s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; const fade = 1 - s.t / s.life; spPos.set([s.x, s.y, s.z], n * 3); spCol.set([s.r * fade, s.g * fade, s.b * fade], n * 3); spSz[n] = s.s; n++; }
    sparkGeo.setDrawRange(0, n); sparkGeo.attributes.position.needsUpdate = sparkGeo.attributes.aCol.needsUpdate = sparkGeo.attributes.aSz.needsUpdate = true;
    return flareK;
  }
  function onEvent(e) {
    const T = { tether: [10, 0x9ff0ff, 3], release: [6, 0x9ff0ff, 2], deliver: [40, 0x7fe0ff, 5, 1.2, 0.4], break: [36, 0x9fff9f, 6, 1.2, 0.35], zap: [30, 0xe0ffff, 8, 0.5, 0.25], burn: [24, 0xffd080, 5, 0.6], hurt: [16, 0xffb080, 4], bump: [5, 0xffe0b0, 2.5, 0.4, 0.18], push: [50, 0xffd27a, 9, 0.6, 0.3], net: [6, 0x7fd8ff, 2, 0.5, 0.2], miss: [4, 0x7fe8ff, 2, 0.3, 0.15], burnFlare: [3, 0xffa040, 2, 0.5] };
    const t = T[e.type]; if (t) burst(e.x, e.y, t[0], t[1], t[2], t[3] || 0.8, t[4] || 0.25);
  }
  return { build, update, onEvent, setKit, clear: clearLevel, setPx(px) { sparkMat.uniforms.uPx.value = px; starPts.material.uniforms.uPx.value = px; }, get counts() { return { sparks: sparks.filter((s) => s.on).length }; } };
}
