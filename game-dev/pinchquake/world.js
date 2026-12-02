// The endless seaside town: seeded chunk generation, chunk streaming with
// bounded memory, instanced voxel props, painted ground tiles and water.
//
// Layout: x runs along the coast (endless both ways); z grows towards the sea.
// Chunk row cz = 0 is the beach (boardwalk, sand, shoreline); cz >= 1 is sea;
// cz <= -1 are city blocks, each with a road on its south and west edges.
// The further inland (more negative cz), the bigger and sturdier the district.
import * as THREE from 'three';
import { DEFS, model } from './models.js';
import { rng, hash4, clamp } from './util.js';

export const S = 40;            // chunk size in world units
const TN = 80;                  // ground texels per chunk side (0.5 units each)
export const ROADW = 6;
export const shoreZ = (x) => 34 + Math.sin(x * 0.15) * 0.9 + Math.sin(x * 0.047 + 1) * 1.4;
const MAX_REMEMBERED = 4000;    // chunks whose destruction we remember

const hexRGB = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const C = {
  grass: hexRGB(0x7cc24f), lawnA: hexRGB(0x88cc58), lawnB: hexRGB(0x7abd4b), sand: hexRGB(0xf3d99b), wet: hexRGB(0xdcc08a),
  plank: hexRGB(0xc98d5a), plank2: hexRGB(0xbb7f4f), gap: hexRGB(0x8f5f38), road: hexRGB(0x5d6372), line: hexRGB(0xf2efe6), yellow: hexRGB(0xf5cf4a),
  walk: hexRGB(0xdcd6c8), walkLine: hexRGB(0xc7c0b1), drive: hexRGB(0xbdb7aa), plaza: hexRGB(0xe6d6bb), plaza2: hexRGB(0xd8c4a4),
  dirt: hexRGB(0xe7cf98), dirt2: hexRGB(0xd9be84), path: hexRGB(0xe0cfa6), soil: hexRGB(0x8a6a48), park: hexRGB(0x73bb4a),
};
const TOWELS = [[0xe8453c, 0xffffff], [0x2f8fd8, 0xffd23f], [0x27b07a, 0xffffff], [0xf26b8a, 0xfff1c4], [0xb27ce0, 0xffffff]].map((p) => p.map(hexRGB));

export function createWorld(scene, opts = {}) {
  let seed = opts.seed ?? 1;
  const lambert = new THREE.MeshLambertMaterial({ vertexColors: true });
  const shared = { time: { value: 0 } };

  // ---------------- instanced pools ----------------
  const pools = new Map();
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), SC = new THREE.Vector3();
  function poolFor(key) {
    let p = pools.get(key);
    if (p) return p;
    const m = model(key);
    p = { key, m, n: 0, cap: 0, owners: [], mesh: null };
    grow(p, 16);
    pools.set(key, p);
    return p;
  }
  function grow(p, cap) {
    const im = new THREE.InstancedMesh(p.m.geo, lambert, cap);
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.frustumCulled = false; im.receiveShadow = true; im.count = p.n;
    if (p.mesh) { im.instanceMatrix.array.set(p.mesh.instanceMatrix.array.subarray(0, p.n * 16)); scene.remove(p.mesh); p.mesh.dispose(); }
    p.mesh = im; p.cap = cap; scene.add(im);
    im.castShadow = casts(p);
  }
  let shadowsOn = true;
  function writeMatrix(p, o) {
    E.set(o.tx || 0, o.rot, o.tz || 0); Q.setFromEuler(E);
    const w = o.wob > 0 ? 1 + Math.sin(o.wob * 40) * 0.08 * o.wob : 1;
    P.set(o.x, o.y || 0, o.z); SC.set(w * (o.sx || 1), (2 - w) * (o.sy || 1), w * (o.sx || 1));
    M4.compose(P, Q, SC);
    M4.toArray(p.mesh.instanceMatrix.array, o.slot * 16);
    p.mesh.instanceMatrix.needsUpdate = true;
  }
  function addInst(o) {
    const p = poolFor(o.key);
    if (p.n >= p.cap) grow(p, p.cap * 2);
    o.slot = p.n; p.owners[p.n] = o; p.n++; p.mesh.count = p.n;
    writeMatrix(p, o);
  }
  function removeInst(o) {
    if (o.slot < 0) return;
    const p = pools.get(o.key), last = p.n - 1, a = p.mesh.instanceMatrix.array;
    if (o.slot !== last) { a.copyWithin(o.slot * 16, last * 16, last * 16 + 16); const mv = p.owners[last]; p.owners[o.slot] = mv; mv.slot = o.slot; }
    p.owners[last] = null; p.n--; p.mesh.count = p.n; o.slot = -1; p.mesh.instanceMatrix.needsUpdate = true;
  }
  const updateInst = (o) => { if (o.slot >= 0) writeMatrix(pools.get(o.key), o); };

  // ---------------- water ----------------
  const waterCommon = `
    uniform float uTime;
    float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`;
  const seaMat = new THREE.ShaderMaterial({
    uniforms: { uTime: shared.time, uShallow: { value: new THREE.Color(0x62e3d6) }, uMid: { value: new THREE.Color(0x26a6d6) }, uDeep: { value: new THREE.Color(0x1872bd) } },
    vertexShader: `${waterCommon}
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix * vec4(position, 1.0);
        w.y += sin(w.x * 0.31 + uTime * 1.3) * 0.07 + sin(w.z * 0.47 - uTime * 1.05) * 0.06;
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${waterCommon}
      uniform vec3 uShallow, uMid, uDeep; varying vec3 vW;
      float shore(float x){ return 34.0 + sin(x * 0.15) * 0.9 + sin(x * 0.047 + 1.0) * 1.4; }
      void main(){
        float d = vW.z - shore(vW.x);
        vec3 c = mix(uShallow, uMid, smoothstep(0.0, 14.0, d));
        c = mix(c, uDeep, smoothstep(14.0, 90.0, d));
        // drifting light bands and glints
        float band = sin(vW.z * 0.8 + sin(vW.x * 0.13 + uTime * 0.4) * 2.2 - uTime * 1.2);
        c += vec3(0.10, 0.13, 0.12) * smoothstep(0.92, 1.0, band) * (1.0 - smoothstep(8.0, 60.0, d));
        vec2 cell = floor(vW.xz * 5.0); float g = hsh(cell + floor(uTime * 3.0));
        c += vec3(0.35) * step(0.996, g) * smoothstep(2.0, 10.0, d);
        // shore foam: a white line that washes in and out
        float wash = sin(uTime * 0.9 + vW.x * 0.05) * 0.6;
        float foam = smoothstep(1.3, 0.2, abs(d - 0.6 - wash)) + smoothstep(0.5, 0.0, d - wash * 0.5);
        float lace = step(0.5, hsh(floor(vW.xz * 4.0)));
        c = mix(c, vec3(0.96, 0.98, 1.0), clamp(foam * (0.75 + lace * 0.25), 0.0, 1.0) * step(-1.5, d));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const seaGeo = new THREE.PlaneGeometry(1, 1, 90, 90); seaGeo.rotateX(-Math.PI / 2); seaGeo.translate(0.5, 0, 0.5);
  const sea = new THREE.Mesh(seaGeo, seaMat); sea.position.y = -0.18; sea.frustumCulled = false; sea.renderOrder = -1;
  scene.add(sea);
  const poolWaterMat = new THREE.ShaderMaterial({
    uniforms: { uTime: shared.time },
    vertexShader: `varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${waterCommon}
      varying vec2 vUv; varying vec3 vW;
      void main(){
        vec3 c = mix(vec3(0.2, 0.72, 0.86), vec3(0.42, 0.86, 0.93), vUv.y);
        float r = sin(vW.x * 5.0 + sin(vW.z * 4.0 + uTime * 2.0) * 1.5 + uTime * 1.6) * sin(vW.z * 4.5 - uTime * 1.3);
        c += vec3(0.5) * smoothstep(0.72, 0.95, r);
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        c = mix(c, vec3(0.12, 0.55, 0.72), smoothstep(0.08, 0.0, edge) * 0.5);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const pwGeo = new THREE.PlaneGeometry(3, 5); pwGeo.rotateX(-Math.PI / 2);
  const pw = { n: 0, cap: 0, owners: [], mesh: null, m: { geo: pwGeo } };
  function pwGrow(cap) {
    const im = new THREE.InstancedMesh(pwGeo, poolWaterMat, cap); im.frustumCulled = false; im.count = pw.n; im.receiveShadow = false;
    if (pw.mesh) { im.instanceMatrix.array.set(pw.mesh.instanceMatrix.array.subarray(0, pw.n * 16)); scene.remove(pw.mesh); pw.mesh.dispose(); }
    pw.mesh = im; pw.cap = cap; scene.add(im);
  }
  pwGrow(16);
  function pwAdd(o) {
    if (pw.n >= pw.cap) pwGrow(pw.cap * 2);
    const w = { x: o.x, z: o.z, y: 0.43, rot: o.rot, slot: pw.n, key: '_pw' };
    pw.owners[pw.n] = w; pw.n++; pw.mesh.count = pw.n; o.water = w;
    E.set(0, o.rot, 0); Q.setFromEuler(E); P.set(w.x, w.y, w.z); SC.set(1, 1, 1); M4.compose(P, Q, SC); M4.toArray(pw.mesh.instanceMatrix.array, w.slot * 16); pw.mesh.instanceMatrix.needsUpdate = true;
  }
  function pwRemove(o) {
    const w = o.water; if (!w || w.slot < 0) return;
    const last = pw.n - 1, a = pw.mesh.instanceMatrix.array;
    if (w.slot !== last) { a.copyWithin(w.slot * 16, last * 16, last * 16 + 16); const mv = pw.owners[last]; pw.owners[w.slot] = mv; mv.slot = w.slot; }
    pw.owners[last] = null; pw.n--; pw.mesh.count = pw.n; w.slot = -1; o.water = null; pw.mesh.instanceMatrix.needsUpdate = true;
  }

  // ---------------- ground tiles ----------------
  const quad = new THREE.BufferGeometry();
  quad.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1], 3));
  quad.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  quad.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  quad.setIndex([0, 3, 2, 0, 2, 1]);
  const groundFree = [];
  function groundMesh() {
    let g = groundFree.pop();
    if (!g) {
      const data = new Uint8Array(TN * TN * 4);
      const tex = new THREE.DataTexture(data, TN, TN, THREE.RGBAFormat);
      tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const mat = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5 });
      const mesh = new THREE.Mesh(quad, mat); mesh.scale.set(S, 1, S); mesh.receiveShadow = true; mesh.matrixAutoUpdate = true;
      g = { mesh, tex, data };
    }
    return g;
  }

  // ---------------- chunk generation (pure, deterministic) ----------------
  /** Returns {objs:[{key,x,z,rot}], tex:Uint8Array RGBA, spots:[[x,z]], kind} for chunk (cx, cz). */
  function generate(cx, cz) {
    const x0 = cx * S, z0 = cz * S;
    const r = rng(hash4(seed, cx, cz, 0x51));
    const tex = new Uint8Array(TN * TN * 4);
    const objs = [], spots = [];
    const occ = []; // occupied rects (local units) for simple overlap checks
    const free = (ax, az, bx, bz) => occ.every((o) => ax >= o[2] || bx <= o[0] || az >= o[3] || bz <= o[1]);
    const put = (key, x, z, rot = 0, mark = true) => {
      const d = DEFS[key]; if (!d) return false;
      const m = model(key), sw = Math.abs(Math.sin(rot)) > 0.5, hx = sw ? m.hz : m.hx, hz = sw ? m.hx : m.hz;
      if (mark) occ.push([x - hx, z - hz, x + hx, z + hz]);
      objs.push({ key, x: x0 + x, z: z0 + z, rot }); return true;
    };
    const tryPut = (key, x, z, rot = 0, pad = 0.2) => {
      const m = model(key), sw = Math.abs(Math.sin(rot)) > 0.5, hx = (sw ? m.hz : m.hx) + pad, hz = (sw ? m.hx : m.hz) + pad;
      if (x - hx < 0 || z - hz < 0 || x + hx > S || z + hz > S || !free(x - hx, z - hz, x + hx, z + hz)) return false;
      return put(key, x, z, rot);
    };
    const nz = (i, j) => (hash4(cx * TN + i, cz * TN + j, seed, 7) & 255) / 255;
    const px = (i, j, rgb, k = 1) => { if (i < 0 || j < 0 || i >= TN || j >= TN) return; const o = (j * TN + i) * 4; tex[o] = Math.min(255, rgb[0] * k); tex[o + 1] = Math.min(255, rgb[1] * k); tex[o + 2] = Math.min(255, rgb[2] * k); tex[o + 3] = 255; };
    const fill = (ax, az, bx, bz, fn) => { for (let j = Math.max(0, Math.round(az * 2)); j < Math.min(TN, Math.round(bz * 2)); j++) for (let i = Math.max(0, Math.round(ax * 2)); i < Math.min(TN, Math.round(bx * 2)); i++) fn(i, j); };
    const solid = (ax, az, bx, bz, rgb, amp = 0.04) => fill(ax, az, bx, bz, (i, j) => px(i, j, rgb, 1 + (nz(i, j) - 0.5) * 2 * amp));
    const grass = (ax, az, bx, bz) => fill(ax, az, bx, bz, (i, j) => px(i, j, C.grass, (((i + cx * TN) >> 1) + ((j + cz * TN) >> 1)) & 1 ? 1.04 : 0.97 + (nz(i, j) - 0.5) * 0.05));
    const lawn = (ax, az, bx, bz, vertical) => fill(ax, az, bx, bz, (i, j) => px(i, j, (((vertical ? i : j) >> 2) & 1) ? C.lawnA : C.lawnB, 1 + (nz(i, j) - 0.5) * 0.05));
    const walk = (ax, az, bx, bz) => fill(ax, az, bx, bz, (i, j) => px(i, j, (i % 4 === 0 || j % 4 === 0) ? C.walkLine : C.walk, 1 + (nz(i, j) - 0.5) * 0.04));
    const kind = cz >= 1 ? 'sea' : cz === 0 ? 'beach' : district(cx, cz);

    if (kind === 'sea') {
      if (cx % 6 === 0 && cz === 1) pier(objs, put, cx);
    } else if (kind === 'beach') {
      for (let j = 0; j < TN; j++) for (let i = 0; i < TN; i++) {
        const lx = i / 2 + 0.25, lz = j / 2 + 0.25, sz = shoreZ(x0 + lx);
        if (lz < 5) px(i, j, (j % 2 ? C.plank : C.plank2), (i + (j >> 1) * 5) % 9 === 0 ? 0.8 : 1 + (nz(i, j) - 0.5) * 0.06);
        else if (lz < 5.5) px(i, j, C.gap);
        else if (lz < sz - 2.2) px(i, j, C.sand, 1 + (nz(i, j) - 0.5) * 0.035 - (nz(j, i) > 0.985 ? 0.06 : 0));
        else if (lz < sz) px(i, j, C.wet, 1 + (nz(i, j) - 0.5) * 0.05 - (lz - sz + 2.2) * 0.04);
      }
      // boardwalk furniture
      for (let x = 3 + r() * 2; x < S - 2; x += 8 + r() * 2) { put('lamp', x, 0.7); spots.push([x + 2, 2.5]); }
      for (let x = 7; x < S - 3; x += 9 + r() * 5) if (r() < 0.75) put('bench', x, 1.0, 0);
      if (r() < 0.6) { const x = 6 + r() * 26; tryPut(r() < 0.5 ? 'cart0' : 'cart1', x, 7.2, Math.PI / 2); }
      const lighthouse = ((cx % 9) + 9) % 9 === 4;
      if (lighthouse) {
        put('lighthouse', 22, 22);
        for (const [dx, dz, k] of [[-5, 2, 0], [5, 3, 1], [-3, 6, 1], [4, -4, 0], [0, 6.5, 0]]) put('rock' + k, 22 + dx, 22 + dz, ((r() * 4) | 0) * Math.PI / 2);
      }
      if (cx % 6 === 0) occ.push([16, 27, 24, S]);
      if (!lighthouse && r() < 0.5) {
        const n = 3 + (r() * 3 | 0), sx = 4 + r() * (S - 8 - n * 2.2);
        for (let i = 0; i < n; i++) put('hut' + ((i + cx) & 3), sx + i * 2.2, 7.6, 0);
      }
      for (let x = 2 + r() * 4; x < S - 2; x += 7 + r() * 6) tryPut('palm' + (r() * 3 | 0), x, 6.3 + r() * 1.5);
      if (!lighthouse && r() < 0.45) tryPut('lifeguard', 8 + r() * 24, 20 + r() * 4, 0);
      // umbrellas, deck chairs, towels, sandcastles
      const nU = lighthouse ? 3 : 7 + (r() * 6 | 0);
      for (let k = 0, tries = 0; k < nU && tries < 60; tries++) {
        const x = 2 + r() * (S - 4), z = 11 + r() * 17;
        if (!tryPut('umbrella' + (r() * 3 | 0), x, z, 0, 0.6)) continue;
        k++;
        const tc = TOWELS[r() * TOWELS.length | 0], tx = x + (r() < 0.5 ? -1.6 : 0.9), tz = z + 0.3;
        fill(tx, tz - 0.9, tx + 1, tz + 1.1, (i, j) => px(i, j, (j % 2 ? tc[0] : tc[1])));
        if (r() < 0.7) tryPut('chair' + (r() * 3 | 0), x + (r() < 0.5 ? 1.2 : -1.2), z + 1.2, Math.PI);
        spots.push([x + 1.5, z + 1.5]);
      }
      for (let k = 0; k < 2 + r() * 3; k++) tryPut('castle', 3 + r() * (S - 6), shoreZ(x0 + 20) - 4.5 + r() * 2, 0);
      if (r() < 0.35) tryPut('boat' + (r() * 2 | 0), 4 + r() * 30, 28 + r() * 2, Math.PI / 2 + r() * 0.4);
      if (cx % 6 === 0) pier(objs, put, cx);
      for (let k = 0; k < 4; k++) spots.push([3 + r() * 34, 9 + r() * 20]);
    } else {
      // roads and sidewalks
      solid(0, 34, S, S, C.road, 0.025); solid(0, 0, ROADW, S, C.road, 0.025);
      fill(ROADW + 2, 37, S, 37.5, (i) => { if ((i >> 2) % 3 !== 0) px(i, 74, C.line); });
      fill(0, 0, ROADW, 32, (i, j) => { if (i === 6 && (j >> 2) % 3 !== 0) px(i, j, C.line); });
      for (let k = 0; k < 6; k++) { fill(ROADW + 0.3, 34.4 + k, ROADW + 1.8, 34.9 + k, (i, j) => px(i, j, C.line, 0.98)); fill(0.4 + k, 32.6, 0.9 + k, 33.8, (i, j) => px(i, j, C.line, 0.98)); }
      fill(0, 34, ROADW, S, (i, j) => px(i, j, C.road, 0.96));
      walk(ROADW, 0, ROADW + 1.5, 34); walk(ROADW, 32.5, S, 34); walk(ROADW, 0, S, 1.5); walk(S - 1.5, 0, S, 34);
      occ.push([0, 32.5, S, S], [0, 0, ROADW + 1.5, S], [0, 0, S, 1.5], [S - 1.5, 0, S, 34]);
      for (let x = 10 + r() * 3; x < S - 3; x += 9 + r() * 3) { put('lamp', x, 33.2, 0, false); spots.push([x + 1.5, 33.3]); }
      for (let z = 4 + r() * 3; z < 31; z += 10 + r() * 3) { put('lamp', ROADW + 0.75, z, 0, false); spots.push([ROADW + 0.8, z + 2]); }
      // parked cars along the kerb
      for (let x = 9 + r() * 4; x < S - 4; x += 4 + r() * 6) if (r() < (kind === 'down' ? 0.25 : 0.45)) put(r() < 0.12 ? 'taxi' : 'car' + (r() * 6 | 0), x, 34.8, r() < 0.5 ? Math.PI / 2 : -Math.PI / 2, false);
      const bx = ROADW + 1.5, bz = 1.5, BW = S - 1.5 - bx; // block interior: 31 x 31
      if (kind === 'park') park(bx, bz, BW);
      else if (kind === 'fair') fair(bx, bz, BW);
      else if (kind === 'town') town(bx, bz, BW);
      else if (kind === 'down') downtown(bx, bz, BW);
      else for (let lz = 0; lz < 2; lz++) for (let lx = 0; lx < 2; lx++) lot(bx + lx * BW / 2, bz + lz * BW / 2, BW / 2, lz === 1, kind === 'sub2');
    }

    function lot(ox, oz, L, facesSouth, rich) {
      // lot-local coords (u, v): v grows towards the street the house faces
      const T = (u, v) => (facesSouth ? [ox + u, oz + v] : [ox + L - u, oz + L - v]);
      const R = (rot) => (facesSouth ? rot : rot + Math.PI);
      const P2 = (key, u, v, rot = 0, pad) => { const [x, z] = T(u, v); return tryPut(key, x, z, R(rot), pad); };
      const [ax, az] = T(0, 0), [bx2, bz2] = T(L, L);
      lawn(Math.min(ax, bx2), Math.min(az, bz2), Math.max(ax, bx2), Math.max(az, bz2), r() < 0.5);
      const big = rich && r() < 0.55;
      const hu = 3 + r() * 1.5 + (big ? 1 : 0), hv = big ? 7.4 : 8.2;
      // driveway and front path
      const dwu = hu < 5 ? L - 2.2 : 1.6;
      { const [p, q] = T(dwu - 1, hv - 1), [p2, q2] = T(dwu + 1, L); solid(Math.min(p, p2), Math.min(q, q2), Math.max(p, p2), Math.max(q, q2), C.drive, 0.03); }
      const hk = big ? 'villa' + (r() * 3 | 0) : 'house' + (r() * 6 | 0);
      const hm = model(hk), hcu = big ? 8.2 : 6.6, hcv = hv - hm.hz;
      P2(hk, hcu, hcv, 0, 0.1);
      { const [p, q] = T(hcu - 0.5, hv), [p2, q2] = T(hcu + 0.5, L); fill(Math.min(p, p2), Math.min(q, q2), Math.max(p, p2), Math.max(q, q2), (i, j) => px(i, j, (i + j) % 3 ? C.path : C.walkLine)); }
      if (r() < 0.7) P2(r() < 0.12 ? 'van' + (r() * 3 | 0) : 'car' + (r() * 6 | 0), dwu, hv + 2.2, 0, 0.05);
      // front fence or hedge, with gaps for the path and driveway
      const hedgey = r() < 0.45;
      for (let u = 1.05; u < L - 0.5; u += 2.08) {
        if (Math.abs(u - hcu) < 1.4 || Math.abs(u - dwu) < 1.8) continue;
        P2(hedgey ? 'hedge' + (r() * 2 | 0) : 'fence' + (r() < 0.7 ? 0 : 1), u, L - 0.35, 0, 0);
      }
      // side hedges/fences between neighbours
      for (let v = 1.2; v < L - 1.5; v += 2.1) if (r() < 0.85) P2(hedgey ? 'fence1' : 'hedge' + (r() * 2 | 0), 0.4, v, Math.PI / 2, 0);
      P2('mailbox' + (r() * 2 | 0), hcu + 1.1, L - 0.9, 0, 0);
      // back garden: pool or shed, trees, flower beds
      if (r() < (rich ? 0.75 : 0.4)) P2('pool', 5 + r() * 5, 3.2, Math.PI / 2, 0.4);
      if (r() < 0.55) P2('shed' + (r() * 3 | 0), L - 2.3, 2, 0, 0.3);
      for (let k = 0; k < 3; k++) P2('tree' + (r() * 3 | 0), 1.6 + r() * (L - 3.2), 1.4 + r() * 1.8, 0, 0.1);
      for (let k = 0; k < 2; k++) P2('flowers' + (r() * 2 | 0), 1.5 + r() * (L - 3), hv + 1 + r() * 3, 0, 0.1);
      for (let k = 0; k < 3; k++) P2('bush' + (r() * 3 | 0), 1 + r() * (L - 2), 1 + r() * (L - 2), 0, 0.05);
      if (r() < 0.4) { const [x, z] = T(dwu + 1.6, L - 2); spots.push([x, z]); }
    }
    function town(ox, oz, L) {
      solid(ox, oz, ox + L, oz + L, C.walk, 0.03);
      // shops facing the main road (south) and the north road
      for (const south of [true, false]) {
        let u = 0.3;
        while (u < L - 6) {
          const k = 'shop' + (r() * 4 | 0), m = model(k);
          if (u + m.hx * 2 > L) break;
          const z = south ? oz + L - m.hz - 0.4 : oz + m.hz + 0.4;
          put(k, ox + u + m.hx, z, south ? 0 : Math.PI); spots.push([ox + u + m.hx, south ? oz + L + 0.6 : oz - 0.3]);
          u += m.hx * 2 + 0.4;
        }
      }
      // middle: apartments, or a car park
      if (r() < 0.6) {
        for (let k = 0; k < 2; k++) { const key = 'apart' + (r() * 3 | 0); tryPut(key, ox + 8 + k * 15, oz + L / 2, (r() < 0.5 ? 0 : Math.PI / 2), 0.1); }
      } else {
        solid(ox + 1, oz + 7, ox + L - 1, oz + L - 7, C.road, 0.03);
        for (let x = ox + 2; x < ox + L - 2; x += 1.8) fill(x, oz + 8, x + 0.15, oz + 12, (i, j) => px(i, j, C.line));
        for (let x = ox + 2.9; x < ox + L - 2; x += 1.8) if (r() < 0.7) tryPut(r() < 0.2 ? 'van' + (r() * 3 | 0) : 'car' + (r() * 6 | 0), x, oz + 10, r() < 0.5 ? 0 : Math.PI, 0);
        for (let x = ox + 2; x < ox + L - 2; x += 1.8) fill(x, oz + L - 12, x + 0.15, oz + L - 8, (i, j) => px(i, j, C.line));
        for (let x = ox + 2.9; x < ox + L - 2; x += 1.8) if (r() < 0.6) tryPut('car' + (r() * 6 | 0), x, oz + L - 10, 0, 0);
        if (r() < 0.6) tryPut('watertower', ox + L / 2, oz + L / 2, 0, 0.1);
      }
      for (let k = 0; k < 4; k++) tryPut('tree' + (r() * 2 | 0), ox + 2 + r() * (L - 4), oz + 7 + r() * (L - 14), 0, 0.2);
      for (let k = 0; k < 3; k++) tryPut('bench', ox + 2 + r() * (L - 4), oz + 7 + r() * (L - 14), 0, 0.2);
      for (let k = 0; k < 2; k++) tryPut('bin' + (k & 1), ox + 2 + r() * (L - 4), oz + 7 + r() * (L - 14), 0, 0.2);
      for (let k = 0; k < 3; k++) spots.push([ox + 3 + r() * (L - 6), oz + L / 2 + (r() - 0.5) * 8]);
    }
    function downtown(ox, oz, L) {
      fill(ox, oz, ox + L, oz + L, (i, j) => px(i, j, ((i >> 2) + (j >> 2)) & 1 ? C.plaza : C.plaza2, 1 + (nz(i, j) - 0.5) * 0.04));
      const layout = r();
      if (layout < 0.45) {
        for (const [u, v] of [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]]) if (r() < 0.8) tryPut('office' + (r() * 3 | 0), ox + u * L, oz + v * L, 0, 0.2);
      } else if (layout < 0.75) {
        tryPut('hotel' + (r() * 2 | 0), ox + L / 2, oz + L - 5, 0, 0.2);
        tryPut('office' + (r() * 3 | 0), ox + 8, oz + 8, 0, 0.2);
        tryPut('apart' + (r() * 3 | 0), ox + L - 8, oz + 7, 0, 0.2);
      } else {
        tryPut('office' + (r() * 3 | 0), ox + 7.5, oz + L / 2, 0, 0.2); tryPut('apart' + (r() * 3 | 0), ox + L - 7, oz + 8, Math.PI / 2, 0.2); tryPut('hotel' + (r() * 2 | 0), ox + L - 8, oz + L - 5, 0, 0.2);
      }
      tryPut('pool', ox + L / 2, oz + L / 2, Math.PI / 2, 0.5);
      for (let k = 0; k < 10; k++) tryPut(k < 5 ? 'tree' + (r() * 3 | 0) : k < 8 ? 'bench' : 'lamp', ox + 1.5 + r() * (L - 3), oz + 1.5 + r() * (L - 3), 0, 0.2);
      for (let k = 0; k < 4; k++) spots.push([ox + 3 + r() * (L - 6), oz + 3 + r() * (L - 6)]);
    }
    function park(ox, oz, L) {
      grass(ox, oz, ox + L, oz + L);
      fill(ox, oz + L / 2 - 1, ox + L, oz + L / 2 + 1, (i, j) => px(i, j, C.path, 1 + (nz(i, j) - 0.5) * 0.06));
      fill(ox + L / 2 - 1, oz, ox + L / 2 + 1, oz + L, (i, j) => px(i, j, C.path, 1 + (nz(i, j) - 0.5) * 0.06));
      occ.push([ox, oz + L / 2 - 1, ox + L, oz + L / 2 + 1], [ox + L / 2 - 1, oz, ox + L / 2 + 1, oz + L]);
      tryPut('pool', ox + L * 0.75, oz + L * 0.25, Math.PI / 2, 0.5);
      for (let k = 0; k < 16; k++) tryPut('tree' + (r() * 3 | 0), ox + 1 + r() * (L - 2), oz + 1 + r() * (L - 2), 0, 0.3);
      for (let k = 0; k < 6; k++) tryPut('flowers' + (r() * 2 | 0), ox + 1 + r() * (L - 2), oz + 1 + r() * (L - 2), 0, 0.2);
      for (let k = 0; k < 4; k++) tryPut('bench', ox + L / 2 + (r() < 0.5 ? -2.4 : 2.4), oz + 2 + r() * (L - 4), Math.PI / 2, 0.1);
      for (let k = 0; k < 6; k++) tryPut('bush' + (r() * 3 | 0), ox + 1 + r() * (L - 2), oz + 1 + r() * (L - 2), 0, 0.1);
      if (r() < 0.6) tryPut(r() < 0.5 ? 'cart0' : 'cart1', ox + L / 2 + 2, oz + L / 2 + 2.5, 0, 0.1);
      for (let k = 0; k < 6; k++) spots.push([ox + L / 2 + (r() - 0.5) * 2, oz + 2 + r() * (L - 4)]);
    }
    function fair(ox, oz, L) {
      fill(ox, oz, ox + L, oz + L, (i, j) => px(i, j, ((i + j) >> 3) & 1 ? C.dirt : C.dirt2, 1 + (nz(i, j) - 0.5) * 0.06));
      tryPut('ferris', ox + L / 2, oz + 5, 0, 0.4);
      tryPut('carousel', ox + 8, oz + L - 9, 0, 0.4);
      for (let k = 0; k < 3; k++) tryPut('tent' + k, ox + 4 + r() * (L - 8), oz + 10 + r() * (L - 14), 0, 0.4);
      for (let k = 0; k < 3; k++) tryPut('stall' + (k & 1), ox + 3 + r() * (L - 6), oz + 9 + r() * (L - 12), 0, 0.3);
      for (let k = 0; k < 2; k++) tryPut('cart' + k, ox + 3 + r() * (L - 6), oz + 9 + r() * (L - 12), 0, 0.3);
      for (let k = 0; k < 8; k++) tryPut(k < 4 ? 'lamp' : 'bin' + (k & 1), ox + 1 + r() * (L - 2), oz + 1 + r() * (L - 2), 0, 0.3);
      for (let k = 0; k < 10; k++) spots.push([ox + 3 + r() * (L - 6), oz + 9 + r() * (L - 12)]);
    }
    // contact shadows: darken the ground right around solid props
    for (const o of objs) {
      const m = model(o.key); if (m.deco || m.h < 0.5 || !m.solid || m.tag === 'tree' || m.tag === 'lamp' || m.tag === 'landmark') continue;
      const sw = Math.abs(Math.sin(o.rot)) > 0.5, hx = sw ? m.hz : m.hx, hz = sw ? m.hx : m.hz, lx = o.x - x0, lz = o.z - z0, e = 0.45;
      fill(lx - hx - e, lz - hz - e, lx + hx + e, lz + hz + e, (i, j) => { const q = (j * TN + i) * 4; if (tex[q + 3]) { tex[q] *= 0.84; tex[q + 1] *= 0.84; tex[q + 2] *= 0.86; } });
    }
    return { objs, tex, spots, kind };
  }
  function pier(objs, put, cx) {
    const x = 20;
    for (let k = 0; k < 9; k++) {
      const z = 32 + k * 4.2;
      const cz = Math.floor(z / S); if (cz !== (objs.__cz ?? null)) { /* placed by the chunk that owns z */ }
      objs.push({ key: 'pier', x: cx * S + x, z, rot: 0, own: cz });
      if (k === 8) { objs.push({ key: 'bench', x: cx * S + x - 1, z: z + 0.5, rot: Math.PI, y: 1.2, own: cz }); objs.push({ key: 'lamp', x: cx * S + x + 1.6, z, rot: 0, y: 1.2, own: cz }); }
    }
  }
  function district(cx, cz) {
    const d = -cz, h = hash4(seed, cx, cz, 0xd1) / 4294967296;
    if (h < 0.07) return 'park';
    if (d >= 3 && h < 0.17) return 'fair';
    const h2 = hash4(seed, cx, cz, 0xd2) / 4294967296;
    if (d <= 3) return 'sub1';
    if (d <= 7) return h2 < 0.15 ? 'town' : 'sub2';
    if (d <= 12) return h2 < 0.25 ? 'sub2' : 'town';
    return h2 < 0.25 ? 'town' : 'down';
  }

  // ---------------- streaming ----------------
  const chunks = new Map();
  const destroyed = new Map(); // chunk key → Set of object indices
  const ck = (cx, cz) => cx + ',' + cz;
  function loadChunk(cx, cz) {
    const g = generate(cx, cz);
    const key = ck(cx, cz), gone = destroyed.get(key);
    const ch = { cx, cz, key, objs: [], spots: g.spots, kind: g.kind, ground: null };
    if (g.kind !== 'sea') {
      const gm = groundMesh(); gm.data.set(g.tex); gm.tex.needsUpdate = true;
      gm.mesh.position.set(cx * S, 0, cz * S); scene.add(gm.mesh); ch.ground = gm;
    }
    g.objs.forEach((d, idx) => {
      if (d.own !== undefined && d.own !== cz) return;
      const m = model(d.key), sw = Math.abs(Math.sin(d.rot)) > 0.5, hx = sw ? m.hz : m.hx, hz = sw ? m.hx : m.hz;
      const o = { key: d.key, m, x: d.x, z: d.z, y: d.y || 0, rot: d.rot, idx, ch, hp: m.hp, alive: true, slot: -1, wob: 0, minx: d.x - hx, maxx: d.x + hx, minz: d.z - hz, maxz: d.z + hz, r: Math.max(hx, hz) };
      if (gone && gone.has(idx)) { o.alive = false; if (m.rubble) addRubble(ch, o); else if (m.splash && d.key === 'pool') { o.dry = true; addInst(o); ch.objs.push(o); } return; }
      addInst(o); ch.objs.push(o);
      if (d.key === 'pool') pwAdd(o);
    });
    chunks.set(key, ch);
    return ch;
  }
  function addRubble(ch, o) {
    const rk = o.m.rubble, rm = model(rk);
    const rb = { key: rk, m: rm, x: o.x, z: o.z, y: 0, rot: o.rot, ch, alive: false, deco: true, slot: -1, minx: o.x, maxx: o.x, minz: o.z, maxz: o.z, r: 0, sx: Math.min(1.25, Math.max(o.maxx - o.minx, o.maxz - o.minz) / (rm.hx * 2)) };
    addInst(rb); ch.objs.push(rb);
  }
  function unloadChunk(ch) {
    for (const o of ch.objs) { if (o.water) pwRemove(o); removeInst(o); }
    ch.objs.length = 0;
    if (ch.ground) { scene.remove(ch.ground.mesh); groundFree.push(ch.ground); ch.ground = null; }
    chunks.delete(ch.key);
  }
  let range = [0, 0, -1, -1];
  /** Keep chunks [cx0..cx1] × [cz0..cz1] loaded; load at most `budget` new chunks now. */
  function stream(cx0, cz0, cx1, cz1, budget = 99) {
    range = [cx0, cz0, cx1, cz1];
    for (const ch of [...chunks.values()]) if (ch.cx < cx0 - 1 || ch.cx > cx1 + 1 || ch.cz < cz0 - 1 || ch.cz > cz1 + 1) unloadChunk(ch);
    // load nearest-first from the centre
    const mx = (cx0 + cx1) / 2, mz = (cz0 + cz1) / 2, want = [];
    for (let cz = cz0; cz <= cz1; cz++) for (let cx = cx0; cx <= cx1; cx++) if (!chunks.has(ck(cx, cz)) && cz <= 2) want.push([cx, cz, (cx - mx) ** 2 + (cz - mz) ** 2]);
    want.sort((a, b) => a[2] - b[2]);
    for (let i = 0; i < want.length && i < budget; i++) loadChunk(want[i][0], want[i][1]);
    return want.length - Math.min(want.length, budget);
  }
  function forEachNear(x, z, rad, fn) {
    const a = Math.floor((x - rad - 2) / S), b = Math.floor((x + rad + 2) / S), c = Math.floor((z - rad - 2) / S), d = Math.floor((z + rad + 2) / S);
    for (let cz = c; cz <= d; cz++) for (let cx = a; cx <= b; cx++) {
      const ch = chunks.get(ck(cx, cz)); if (!ch) continue;
      for (const o of ch.objs) if (o.alive && o.maxx > x - rad && o.minx < x + rad && o.maxz > z - rad && o.minz < z + rad) fn(o);
    }
  }
  /** Break a prop: remove it, remember it, leave rubble or an empty pool behind. */
  function smash(o) {
    if (!o.alive) return;
    o.alive = false;
    const ch = o.ch;
    let set = destroyed.get(ch.key);
    if (!set) { set = new Set(); destroyed.set(ch.key, set); if (destroyed.size > MAX_REMEMBERED) destroyed.delete(destroyed.keys().next().value); }
    set.add(o.idx);
    if (o.key === 'pool') { pwRemove(o); o.dry = true; return; }
    removeInst(o);
    const i = ch.objs.indexOf(o); if (i >= 0) ch.objs.splice(i, 1);
    if (o.m.rubble) addRubble(ch, o);
  }
  const wobbling = new Set();
  function wobble(o) { o.wob = 1; wobbling.add(o); updateInst(o); }
  function update(dt, time, focus) {
    shared.time.value = time;
    for (const o of wobbling) { o.wob = Math.max(0, o.wob - dt * 3); updateInst(o); if (o.wob <= 0) wobbling.delete(o); }
    const L = 700;
    sea.position.set(Math.round(focus.x / 4) * 4 - L / 2, -0.18, 20); sea.scale.set(L, 1, Math.max(120, focus.z + 360));
  }
  function reset(newSeed) {
    for (const ch of [...chunks.values()]) unloadChunk(ch);
    destroyed.clear(); wobbling.clear();
    if (newSeed !== undefined) seed = newSeed >>> 0;
  }
  function stats() {
    let inst = 0, cap = 0, objs = 0; for (const p of pools.values()) { inst += p.n; cap += p.cap; }
    for (const ch of chunks.values()) objs += ch.objs.length;
    return { chunks: chunks.size, instances: inst + pw.n, capacity: cap + pw.cap, objects: objs, pools: pools.size, remembered: destroyed.size, groundPool: groundFree.length };
  }
  function breakdown() { return [...pools.values()].map((p) => [p.key, p.n, p.n * p.m.geo.index.count / 3]).sort((a, b) => b[2] - a[2]); }
  let smallShadows = true;
  const casts = (p) => shadowsOn && !p.m.deco && !p.m.noShadow && (smallShadows || p.m.actor || p.m.tier > 1);
  function setShadows(on, small = smallShadows) { shadowsOn = on; smallShadows = small; for (const p of pools.values()) p.mesh.castShadow = casts(p); }
  /** Deterministic fingerprint of a chunk's generated content (for tests). */
  function fingerprint(cx, cz, s = seed) {
    const old = seed; seed = s >>> 0;
    const g = generate(cx, cz); seed = old;
    let h = g.objs.length;
    for (const o of g.objs) h = hash4(h, Math.round(o.x * 100), Math.round(o.z * 100), o.key.length * 131 + o.key.charCodeAt(o.key.length - 1));
    for (let i = 0; i < g.tex.length; i += 97) h = hash4(h, g.tex[i]);
    return { hash: h >>> 0, objs: g.objs.length, kind: g.kind };
  }
  return {
    get seed() { return seed; }, chunks, breakdown, get smallShadows() { return smallShadows; }, stream, forEachNear, smash, wobble, update, reset, stats, setShadows, fingerprint, updateInst, addInst, removeInst,
    get range() { return range; }, district, kindAt: (x, z) => { const cz = Math.floor(z / S); return cz >= 1 ? 'sea' : cz === 0 ? (z > shoreZ(x) ? 'sea' : 'beach') : district(Math.floor(x / S), cz); },
    chunkAt: (x, z) => chunks.get(ck(Math.floor(x / S), Math.floor(z / S))), ck, clampZ: (z) => clamp(z, -1e9, 60),
  };
}
