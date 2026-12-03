// The 3D view of a mission: a diorama block of terrain with a painted ground
// texture plus a live fire-state overlay (char, glow, wet ground, retardant),
// instanced trees, bushes and houses that scorch and collapse, the station,
// units with selection rings and gauges, resident markers and order overlays.
import * as THREE from 'three';
import { T, FUEL } from './map.js';
import { treeGeos, houseGeos, unitGeo, rotorGeo, bucketGeo, planeGeo } from './models.js';
import { TYPES } from './sim.js';
import { NOISE } from './fx.js';
import { hashf, clamp } from './util.js';
import { HOUSES } from './kit.js';

const PX = 8; // ground texture pixels per cell
export const WATER_Y = -0.12;
const WALLS = [0xf3ead8, 0xe8d7b5, 0xd9e3e8, 0xf0d5c0, 0xcfd8c0, 0xe9c9a0, 0xf4f0e6];
const ROOFS = [0xa8432f, 0x7a4a36, 0x55606b, 0x8c3b2f, 0x6b5444, 0x3f5a6b, 0x9a5a3a];
const KIND = {
  house: { s: [1, 1, 1] }, shop: { s: [1.1, 0.95, 1], wall: 0xe6d3a3, roof: 0x4f6470 }, farm: { s: [1.1, 1.05, 1], wall: 0xf6f2ea, roof: 0x6b4a3a },
  barn: { s: [1.4, 1.3, 1.15], wall: 0xa8322a, roof: 0x4a4440 }, cabin: { s: [0.9, 0.95, 0.9], wall: 0x8a5a36, roof: 0x3f5d3a }, lodge: { s: [1.6, 1.4, 1.45], wall: 0x7a4e2e, roof: 0x2f4a33 },
};

/** K: prepared Kenney models (kit.js), or null to draw everything procedurally. */
export function createView(scene, K = null) {
  const G = { ...treeGeos(), ...houseGeos() };
  const vc = new THREE.MeshLambertMaterial({ vertexColors: true });
  const unitG = Object.fromEntries(TYPES.map((t) => [t, unitGeo(t)]));
  const rotorG = rotorGeo(), bucketG = bucketGeo(), planeG = planeGeo();
  const ringG = new THREE.RingGeometry(0.58, 0.72, 28); ringG.rotateX(-Math.PI / 2);
  const discG = new THREE.CircleGeometry(0.5, 16); discG.rotateX(-Math.PI / 2);
  const barG = new THREE.PlaneGeometry(1, 1); barG.translate(0.5, 0, 0);
  const timeU = { value: 0 };
  let V = null; // per-mission state
  const icons = makeIcons();

  function build(sim, night) {
    dispose();
    const M = sim.map, { W, H, N, hv, type } = M, VW = W + 1;
    const group = new THREE.Group(); scene.add(group);
    const gy = (x, y) => { // terrain height, bilinear between cell corners
      x = clamp(x, 0, W - 0.001); y = clamp(y, 0, H - 0.001);
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      const a = hv[yi * VW + xi], b = hv[yi * VW + xi + 1], c = hv[(yi + 1) * VW + xi], d = hv[(yi + 1) * VW + xi + 1];
      return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
    };
    const surf = (x, y) => Math.max(gy(x, y), WATER_Y);
    // ---- ground texture ----
    const cv = document.createElement('canvas'); cv.width = W * PX; cv.height = H * PX;
    const ctx = cv.getContext('2d');
    paintGround(ctx, sim, night);
    const groundTex = new THREE.CanvasTexture(cv); groundTex.colorSpace = THREE.SRGBColorSpace; groundTex.anisotropy = 4;
    const stData = new Uint8Array(N * 4), stateTex = new THREE.DataTexture(stData, W, H, THREE.RGBAFormat);
    stateTex.magFilter = THREE.LinearFilter; stateTex.minFilter = THREE.LinearFilter; stateTex.needsUpdate = true;
    // ---- terrain ----
    const pos = new Float32Array(VW * (H + 1) * 3), uv = new Float32Array(VW * (H + 1) * 2), idx = [];
    for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { const k = y * VW + x; pos[k * 3] = x; pos[k * 3 + 1] = hv[k]; pos[k * 3 + 2] = y; uv[k * 2] = x / W; uv[k * 2 + 1] = 1 - y / H; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = y * VW + x, b = a + 1, c = a + VW, d = c + 1; if ((x + y) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); tg.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); tg.setIndex(idx); tg.computeVertexNormals();
    groundTex.flipY = true;
    const tmat = new THREE.MeshLambertMaterial({ map: groundTex });
    tmat.onBeforeCompile = (sh) => {
      sh.uniforms.uState = { value: stateTex }; sh.uniforms.uTime = timeU; sh.uniforms.uGrid = { value: new THREE.Vector2(W, H) };
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform sampler2D uState; uniform float uTime; uniform vec2 uGrid;\n${NOISE}`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec2 suv = vec2(vMapUv.x, 1.0 - vMapUv.y);
          vec4 st = texture2D(uState, suv);
          float nn = vn(suv * uGrid * 3.0) * 0.6 + vn(suv * uGrid * 9.0) * 0.4;
          vec3 ash = mix(vec3(0.055, 0.05, 0.048), vec3(0.26, 0.24, 0.22), nn * nn);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.8, 0.26, 0.2), st.a * 0.72);
          diffuseColor.rgb *= 1.0 - st.b * 0.3;
          diffuseColor.rgb = mix(diffuseColor.rgb, ash, smoothstep(0.04, 0.85, st.r));`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float fl = 0.72 + 0.28 * sin(uTime * 6.0 + nn * 14.0) * sin(uTime * 2.3 + nn * 6.0);
          float hot = smoothstep(0.32, 0.6, st.g);
          // flames light the ground; smouldering ash only glints in specks
          totalEmissiveRadiance += vec3(1.0, 0.33, 0.05) * (hot * st.g * st.g * 2.4 * fl + (1.0 - hot) * st.g * smoothstep(0.8, 0.97, vn(suv * uGrid * 11.0 + uTime * 0.04)) * 1.6);`);
    };
    const terrain = new THREE.Mesh(tg, tmat); terrain.receiveShadow = true; group.add(terrain);
    // the sides of the diorama block, with water where a river leaves the map
    {
      const sp = [], sc = [], si = [];
      const edge = []; for (let x = 0; x <= W; x++) edge.push([x, 0]); for (let y = 1; y <= H; y++) edge.push([W, y]); for (let x = W - 1; x >= 0; x--) edge.push([x, H]); for (let y = H - 1; y >= 1; y--) edge.push([0, y]); edge.push([0, 0]);
      const earth = new THREE.Color(night ? 0x3a2c22 : 0x7a5a3c), deep = new THREE.Color(night ? 0x1d1611 : 0x4a3524), wcol = new THREE.Color(0x2c6e8e);
      for (const [x, y] of edge) {
        const h = hv[y * VW + x], top = Math.max(h, WATER_Y), b = sp.length / 3;
        sp.push(x, top, y, x, h, y, x, -3, y);
        const ct = h < WATER_Y ? wcol : earth;
        sc.push(ct.r, ct.g, ct.b, earth.r, earth.g, earth.b, deep.r, deep.g, deep.b);
        if (b) { const a = b - 3; si.push(a, b, a + 1, b, b + 1, a + 1, a + 1, b + 1, a + 2, b + 1, b + 2, a + 2); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3)); g.setIndex(si); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); group.add(m);
      const base = new THREE.Mesh(new THREE.PlaneGeometry(W + 30, H + 30), new THREE.MeshBasicMaterial({ color: night ? 0x0b0f1a : 0x5d7a63, transparent: true, opacity: 0.25 }));
      base.rotation.x = -Math.PI / 2; base.position.set(W / 2, -3.2, H / 2); group.add(base);
    }
    // water
    const wmat = new THREE.MeshPhongMaterial({ color: night ? 0x1a3d55 : 0x2f86b0, transparent: true, opacity: 0.84, shininess: 90, specular: night ? 0x334455 : 0x9fc8e0 });
    wmat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = timeU;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform float uTime;\n${NOISE}`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          float w1 = vn(vW.xz * 1.3 + vec2(uTime * 0.35, uTime * 0.2)), w2 = vn(vW.xz * 2.7 - vec2(uTime * 0.25, -uTime * 0.3));
          normal = normalize(normal + vec3((w1 - 0.5) * 0.35, 0.0, (w2 - 0.5) * 0.35));`);
    };
    const wg = new THREE.PlaneGeometry(W, H); wg.rotateX(-Math.PI / 2); wg.translate(W / 2, WATER_Y, H / 2);
    const waterMesh = new THREE.Mesh(wg, wmat); waterMesh.receiveShadow = true; waterMesh.renderOrder = 1; group.add(waterMesh);

    // ---- vegetation ----
    const counts = { conifer: 0, broad: 0, bush: 0, rock: 0, bale: 0 };
    const plan = [];
    const MAXPER = 3, cellInst = new Int32Array(N * MAXPER).fill(-1), cellN = new Uint8Array(N);
    const KINDS = ['conifer', 'broad', 'bush', 'rock', 'bale'];
    const put = (i, kind, x, y, s, rot, tint) => { const k = KINDS.indexOf(kind); const id = counts[kind]++; plan.push([k, id, x, y, s, rot, tint]); if (cellN[i] < MAXPER) cellInst[i * MAXPER + cellN[i]++] = (k << 24) | id; };
    for (let i = 0; i < N; i++) {
      const t = type[i], x0 = i % W, y0 = (i / W) | 0, r = (k) => hashf(i, k, sim.def.seed);
      const jx = () => x0 + 0.2 + r(7) * 0.6, jy = () => y0 + 0.2 + r(8) * 0.6;
      if (t === T.FOREST) {
        put(i, r(1) < 0.72 ? 'conifer' : 'broad', jx(), jy(), 0.95 + r(2) * 0.5, r(3) * 6.28, r(4));
        if (r(5) < 0.45) put(i, r(6) < 0.6 ? 'conifer' : 'bush', x0 + 0.15 + r(9) * 0.7, y0 + 0.15 + r(10) * 0.7, 0.55 + r(11) * 0.35, r(12) * 6.28, r(13));
      } else if (t === T.BRUSH) {
        put(i, 'bush', jx(), jy(), 0.9 + r(2) * 0.6, r(3) * 6.28, r(4));
        if (r(5) < 0.55) put(i, r(6) < 0.25 ? 'broad' : 'bush', x0 + 0.15 + r(9) * 0.7, y0 + 0.15 + r(10) * 0.7, r(6) < 0.25 ? 0.55 : 0.7 + r(11) * 0.4, r(12) * 6.28, r(13));
      } else if (t === T.GRASS) { if (r(1) < 0.035) put(i, r(2) < 0.7 ? 'broad' : 'conifer', jx(), jy(), 0.8 + r(3) * 0.4, r(4) * 6.28, r(5)); else if (r(1) < 0.07) put(i, 'bush', jx(), jy(), 0.6 + r(3) * 0.4, r(4) * 6.28, r(5)); }
      else if (t === T.TOWN) { if (r(1) < 0.16) put(i, 'broad', jx(), jy(), 0.7 + r(3) * 0.35, r(4) * 6.28, r(5)); else if (r(1) < 0.3) put(i, 'bush', jx(), jy(), 0.6 + r(3) * 0.3, r(4) * 6.28, r(5)); }
      else if (t === T.CROP) { if (r(1) < 0.035) put(i, 'bale', jx(), jy(), 1, r(4) * 6.28, r(5)); }
      else if (t === T.ROCK) { put(i, 'rock', jx(), jy(), 0.8 + r(2) * 0.7, r(3) * 6.28, r(4)); }
    }
    const inst = KINDS.map((k) => {
      const n = Math.max(1, counts[k]);
      const parts = K && K.veg[k] ? K.veg[k] : [{ geometry: G[k], material: vc }];
      // one InstancedMesh per material; the others share the first one's matrices and colours
      const ms = parts.map((pt, j) => {
        const m = new THREE.InstancedMesh(pt.geometry, pt.material, j ? 1 : n); m.count = counts[k];
        m.castShadow = k !== 'bale' && k !== 'rock'; m.receiveShadow = false;
        group.add(m); return m;
      });
      const m = ms[0];
      m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
      for (const x of ms.slice(1)) { x.instanceMatrix = m.instanceMatrix; x.instanceColor = m.instanceColor; }
      return { m, ms, base: new Float32Array(n * 3), tr: new Float32Array(n * 5) };
    });
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), vp = new THREE.Vector3(), vs = new THREE.Vector3(), col = new THREE.Color();
    for (const [k, id, x, y, s, rot, tint] of plan) {
      const I = inst[k], z = gy(x, y);
      I.tr.set([x, z, y, s, rot], id * 5);
      const shade = 0.82 + tint * 0.36, warm = KINDS[k] === 'bush' ? 0.06 * (tint - 0.5) : 0;
      I.base.set([shade + warm, shade, shade - warm * 2], id * 3);
      I.m.instanceColor.setXYZ(id, shade + warm, shade, shade - warm * 2);
      setM(I, id, 1, 1);
    }
    function setM(I, id, sxz, sy, tilt = 0) {
      const o = id * 5; e.set(tilt, I.tr[o + 4], tilt * 0.5); q.setFromEuler(e);
      vp.set(I.tr[o], I.tr[o + 1] - 0.02, I.tr[o + 2]); vs.set(I.tr[o + 3] * sxz, I.tr[o + 3] * sy, I.tr[o + 3] * sxz);
      mtx.compose(vp, q, vs); I.m.setMatrixAt(id, mtx);
    }
    for (const I of inst) { I.m.instanceMatrix.needsUpdate = true; I.m.instanceColor.needsUpdate = true; for (const m of I.ms) m.computeBoundingSphere(); }

    // ---- houses ----
    const NH = Math.max(1, sim.houses.length);
    const walls = new THREE.InstancedMesh(G.walls, vc, NH), roofs = new THREE.InstancedMesh(G.roof, vc, NH), rubble = new THREE.InstancedMesh(G.rubble, vc, NH);
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffd27a }), wins = new THREE.InstancedMesh(G.windows, winMat, NH);
    for (const m of [walls, roofs, rubble]) { m.castShadow = true; m.receiveShadow = true; m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NH * 3), 3); group.add(m); }
    group.add(wins); wins.visible = !!night;
    // Kenney houses: one InstancedMesh per model (and material); barns stay ours
    const kh = {}, hSlot = [];
    if (K) K.night.value = night ? 1 : 0;
    sim.houses.forEach((o) => {
      const list = K && HOUSES[o.kind];
      if (!list) { hSlot.push(null); return; }
      const name = list[(hashf(o.id, 5, sim.def.seed) * list.length) | 0];
      if (!kh[name]) kh[name] = { n: 0 };
      hSlot.push([name, kh[name].n++]);
    });
    for (const [name, h] of Object.entries(kh)) {
      h.ms = K.houses[name].map((pt) => {
        const m = new THREE.InstancedMesh(pt.geometry, pt.material, h.n); m.castShadow = true; m.receiveShadow = true;
        m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(h.n * 3), 3);
        pt.geometry.setAttribute('aTint', new THREE.InstancedBufferAttribute(new Float32Array(h.n * 3).fill(1), 3));
        group.add(m); return m;
      });
    }
    const hBase = [];
    sim.houses.forEach((o, k) => {
      const K = KIND[o.kind] || KIND.house, r = (n) => hashf(o.id, n, sim.def.seed);
      const wall = K.wall ?? WALLS[(r(1) * WALLS.length) | 0], roof = K.roof ?? ROOFS[(r(2) * ROOFS.length) | 0];
      const y = gy(o.x, o.y) - 0.03, rot = [0, Math.PI / 2, Math.PI, -Math.PI / 2][o.rot] || 0;
      hBase.push({ x: o.x, y, z: o.y, rot, s: K.s, wall, roof, kind: o.kind });
      col.set(wall); walls.instanceColor.setXYZ(k, col.r, col.g, col.b);
      col.set(roof); roofs.instanceColor.setXYZ(k, col.r, col.g, col.b);
      rubble.instanceColor.setXYZ(k, 1, 1, 1);
      houseM(k, 'ok');
    });
    function houseM(k, state) {
      const b = hBase[k]; e.set(0, b.rot, 0); q.setFromEuler(e); vp.set(b.x, b.y, b.z);
      const lost = state === 'lost', sl = hSlot[k];
      const f = state === 'burning' ? [1.25, 0.62, 0.42] : state === 'saved' ? [0.62, 0.58, 0.55] : [1, 1, 1];
      if (sl) {
        const h = kh[sl[0]], j = sl[1], sk = lost ? 0 : b.kind === 'lodge' ? 1.2 : 1;
        vs.set(sk, sk, sk); mtx.compose(vp, q, vs); col.set(b.roof);
        for (const m of h.ms) { m.setMatrixAt(j, mtx); m.instanceColor.setXYZ(j, col.r, col.g, col.b); m.geometry.attributes.aTint.setXYZ(j, f[0], f[1], f[2]); m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.geometry.attributes.aTint.needsUpdate = true; }
      }
      vs.set(lost || sl ? 0 : b.s[0], lost || sl ? 0 : b.s[1], lost || sl ? 0 : b.s[2]); mtx.compose(vp, q, vs); walls.setMatrixAt(k, mtx); roofs.setMatrixAt(k, mtx); wins.setMatrixAt(k, mtx);
      vs.set(lost ? b.s[0] : 0, lost ? 1 : 0, lost ? b.s[2] : 0); mtx.compose(vp, q, vs); rubble.setMatrixAt(k, mtx);
      col.set(b.wall); walls.instanceColor.setXYZ(k, col.r * f[0], col.g * f[1], col.b * f[2]);
      col.set(b.roof); roofs.instanceColor.setXYZ(k, col.r * f[0], col.g * f[1], col.b * f[2]);
      for (const m of [walls, roofs, rubble, wins]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    }
    for (const m of [walls, roofs, rubble, wins]) m.computeBoundingSphere();
    for (const h of Object.values(kh)) for (const m of h.ms) m.computeBoundingSphere();
    // station, hydrants, bridges
    const st = new THREE.Mesh(G.station, vc); const bp = M.base.pad;
    st.position.set(bp.x, gy(bp.x, bp.y) - 0.02, bp.y);
    st.rotation.y = M.base.side === 'n' ? Math.PI : M.base.side === 'e' ? Math.PI / 2 : M.base.side === 'w' ? -Math.PI / 2 : 0;
    st.castShadow = true; st.receiveShadow = true; st.scale.setScalar(1.05); group.add(st);
    if (K) { // a parked ambulance beside the station
      const amb = new THREE.Group(); for (const pt of K.ambulance) { const m = new THREE.Mesh(pt.geometry, pt.material); m.castShadow = true; amb.add(m); }
      amb.position.set(-1.3, 0, 0.78); amb.rotation.y = -Math.PI / 2; st.add(amb);
    }
    const hyd = M.hydrants.slice(0, -1);
    const hm = new THREE.InstancedMesh(G.hydrant, vc, Math.max(1, hyd.length)); hm.count = hyd.length;
    hyd.forEach((c, k) => { const x = (c % W) + 0.82, y = ((c / W) | 0) + 0.82; mtx.makeTranslation(x, gy(x, y), y); hm.setMatrixAt(k, mtx); });
    group.add(hm);
    const bridges = []; for (let i = 0; i < N; i++) if (M.bridge[i]) bridges.push(i);
    if (bridges.length) {
      const bm = new THREE.InstancedMesh(G.deck, vc, bridges.length); bm.castShadow = true; bm.receiveShadow = true;
      bridges.forEach((c, k) => {
        const x = (c % W) + 0.5, y = ((c / W) | 0) + 0.5, ns = (c >= W && M.bridge[c - W]) || (c + W < N && (M.bridge[c + W] || type[c + W] === T.ROAD)) && !(M.bridge[c - 1] || M.bridge[c + 1]);
        e.set(0, ns ? Math.PI / 2 : 0, 0); q.setFromEuler(e); vp.set(x, 0.05, y); vs.set(1.02, 1, 1); mtx.compose(vp, q, vs); bm.setMatrixAt(k, mtx);
      });
      group.add(bm);
    }
    // overlays: planned firebreak cells, order lines, previews
    const planMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.86, 0.86).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.38, depthWrite: false }), 900);
    planMesh.count = 0; planMesh.renderOrder = 2; planMesh.frustumCulled = false; group.add(planMesh);
    const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(64 * 6), 3)); lineGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(64 * 6), 3));
    const orderLines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, depthTest: false }));
    orderLines.renderOrder = 6; orderLines.frustumCulled = false; group.add(orderLines);
    const dragGeo = new THREE.BufferGeometry(); dragGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(400 * 3), 3));
    const dragLine = new THREE.Line(dragGeo, new THREE.LineBasicMaterial({ color: 0xffe066, depthTest: false })); dragLine.renderOrder = 7; dragLine.frustumCulled = false; dragLine.visible = false; group.add(dragLine);
    const ribbonGeo = new THREE.BufferGeometry(); ribbonGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(42 * 3), 3));
    { const ii = []; for (let k = 0; k < 20; k++) { const a = k * 2; ii.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } ribbonGeo.setIndex(ii); }
    const ribbon = new THREE.Mesh(ribbonGeo, new THREE.MeshBasicMaterial({ color: 0xe0443a, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide })); ribbon.renderOrder = 6; ribbon.frustumCulled = false; ribbon.visible = false; group.add(ribbon);
    const boxSel = null;
    // markers above houses with people at home
    const markers = sim.houses.map((o) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: icons.res[1], depthTest: false, transparent: true, sizeAttenuation: false })); s.scale.set(0.05, 0.05, 1); s.center.set(0.5, 0); s.renderOrder = 8; s.position.set(o.x, gy(o.x, o.y) + (o.kind === 'lodge' ? 1.5 : 1.0), o.y); s.visible = false; group.add(s); return s; });

    V = {
      sim, group, cv, ctx, groundTex, stData, stateTex, terrain, tmat, waterMesh, wmat, inst, cellInst, cellN, KINDS, setM, walls, roofs, rubble, wins, houseM, hState: sim.houses.map(() => 'ok'),
      planMesh, orderLines, lineGeo, dragLine, dragGeo, ribbon, ribbonGeo, markers, gy, surf, units: new Map(), planes: new Map(), smoulder: new Float32Array(N), seenFire: new Uint8Array(N), brkDrawn: new Uint8Array(N), groundDirty: 0, night, boxSel, st, hm,
    };
    return V;
  }

  function dispose() {
    if (!V) return;
    scene.remove(V.group);
    V.group.traverse((o) => { if (o.isMesh || o.isLine || o.isSprite) { if (o.geometry && !(K && K.keep.has(o.geometry)) && !Object.values(G).includes(o.geometry) && !Object.values(unitG).includes(o.geometry) && o.geometry !== rotorG && o.geometry !== bucketG && o.geometry !== planeG && o.geometry !== ringG && o.geometry !== discG && o.geometry !== barG) o.geometry.dispose(); const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) if (m && m !== vc && !(K && K.keep.has(m))) m.dispose(); } });
    V.groundTex.dispose(); V.stateTex.dispose();
    V = null;
  }

  // per-frame sync from the simulation
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color();
  function update(dt, time, camera, opts) {
    if (!V) return;
    const sim = V.sim, M = sim.map, { W, N, type } = M;
    timeU.value = time;
    // cells that changed: trees scorch, burn and fall; breaks are drawn into the ground
    const changed = sim.takeDirty();
    const touched = new Set();
    for (const i of changed) {
      const f = sim.fire[i];
      if (f === 1 && !V.seenFire[i]) V.seenFire[i] = 1;
      if (f === 2 && V.seenFire[i] !== 2) { V.seenFire[i] = 2; V.smoulder[i] = 1; }
      if (sim.brk[i] && !V.brkDrawn[i]) { V.brkDrawn[i] = 1; drawBreak(i); V.groundDirty = 1; }
      for (let k = 0; k < V.cellN[i]; k++) {
        const code = V.cellInst[i * 3 + k], kind = code >> 24, id = code & 0xffffff, I = V.inst[kind];
        const b = I.base;
        if (sim.brk[i] && kind !== 3) { V.setM(I, id, 0, 0); touched.add(kind); continue; }
        if (f === 1) { I.m.instanceColor.setXYZ(id, b[id * 3] * 1.1, b[id * 3 + 1] * 0.5, b[id * 3 + 2] * 0.28); }
        else if (f === 2) { I.m.instanceColor.setXYZ(id, 0.13, 0.12, 0.11); V.setM(I, id, kind === 0 ? 0.45 : 0.6, kind === 2 ? 0.45 : 0.92, kind === 0 ? 0 : 0.18); }
        else if (f === 3) { I.m.instanceColor.setXYZ(id, b[id * 3] * 0.55, b[id * 3 + 1] * 0.45, b[id * 3 + 2] * 0.35); }
        touched.add(kind);
      }
    }
    for (const k of touched) { V.inst[k].m.instanceColor.needsUpdate = true; V.inst[k].m.instanceMatrix.needsUpdate = true; }
    if (V.groundDirty && (V.groundDirty += dt) > 0.35) { V.groundTex.needsUpdate = true; V.groundDirty = 0; }
    // houses
    sim.houses.forEach((o, k) => { if (V.hState[k] !== o.state) { V.hState[k] = o.state; V.houseM(k, o.state); } });
    // fire-state overlay texture
    const S = V.stData, fire = sim.fire, heat = sim.heat, wet = sim.wet, ret = sim.ret, burnT = sim.burnT, sm = V.smoulder;
    for (let i = 0; i < N; i++) {
      const f = fire[i], o = i * 4;
      let ch = 0, gl = 0;
      if (f === 1) { const Fb = FUEL[type[i]].burn || 1; ch = 0.35 + (1 - burnT[i] / Fb) * 0.6; gl = Math.min(1, heat[i] * 0.95); }
      else if (f === 2) { ch = 1; if (sm[i] > 0) { sm[i] = Math.max(0, sm[i] - dt / 50); gl = sm[i] * 0.3; } }
      else if (f === 3) ch = 0.55;
      S[o] = ch * 255; S[o + 1] = gl * 255; S[o + 2] = wet[i] * 255; S[o + 3] = ret[i] * 255;
    }
    V.stateTex.needsUpdate = true;
    syncUnits(dt, time, camera, opts);
    syncPlanes(dt);
    // resident markers
    sim.houses.forEach((o, k) => {
      const s = V.markers[k], show = o.residents > 0 && o.state !== 'lost';
      s.visible = show || (o.kind === 'lodge' && o.state !== 'lost' && opts.protectLodge);
      if (!s.visible) return;
      const hot = o.threat > 0.35;
      s.material.map = o.residents > 0 ? (hot ? icons.hot : icons.res)[Math.min(4, o.residents)] : icons.star;
      const sz = (opts.small ? 0.075 : 0.05) * (hot ? 1 + 0.12 * Math.sin(time * 8) : 1);
      s.scale.set(sz, sz, 1);
    });
    // planned firebreak cells
    let pn = 0;
    for (const u of sim.units) {
      const j = u.job; if (!j || j.kind !== 'line') continue;
      for (let k = j.k; k < j.cells.length && pn < 900; k++) { const c = j.cells[k]; if (sim.brk[c]) continue; const x = (c % W) + 0.5, y = ((c / W) | 0) + 0.5; mtx.makeTranslation(x, V.surf(x, y) + 0.06, y); V.planMesh.setMatrixAt(pn++, mtx); }
    }
    V.planMesh.count = pn; V.planMesh.instanceMatrix.needsUpdate = true;
    // order lines for the selection
    const P = V.lineGeo.attributes.position.array, Cc = V.lineGeo.attributes.color.array; let ln = 0;
    for (const u of sim.units) {
      if (!u.sel || !u.job || ln >= 64) continue;
      const j = u.job; let tx, ty, c = 0x7cfc4a;
      if (j.kind === 'line') { const cc = j.cells[Math.min(j.k, j.cells.length - 1)]; tx = (cc % W) + 0.5; ty = ((cc / W) | 0) + 0.5; c = 0xffd23f; }
      else if (j.kind === 'evac') { const o = sim.houses[j.house]; if (!o) continue; tx = u.mode === 'safe' ? M.base.pad.x : o.x; ty = u.mode === 'safe' ? M.base.pad.y : o.y; c = 0x7fb2ff; }
      else if (j.kind === 'refill' || j.kind === 'return') { const p = u.path && u.path[u.path.length - 1]; if (!p) continue; [tx, ty] = p; c = 0x6fd3ff; }
      else if (j.x !== undefined) { tx = j.x; ty = j.y; c = j.kind === 'move' ? 0x7cfc4a : 0xff8a4c; }
      else continue;
      const uy = V.surf(u.x, u.y) + 0.25 + (u.type === 'heli' ? u.z : 0);
      P.set([u.x, uy, u.y, tx, V.surf(tx, ty) + 0.2, ty], ln * 6); col.set(c); Cc.set([col.r, col.g, col.b, col.r, col.g, col.b], ln * 6); ln++;
    }
    V.lineGeo.setDrawRange(0, ln * 2); V.lineGeo.attributes.position.needsUpdate = true; V.lineGeo.attributes.color.needsUpdate = true;
  }

  function syncUnits(dt, time, camera, opts) {
    const sim = V.sim, seen = new Set(), k = opts.unitScale || 1;
    for (const u of sim.units) {
      seen.add(u.id);
      let o = V.units.get(u.id);
      if (!o) {
        let mesh;
        if (K && K.units[u.type]) { mesh = new THREE.Group(); for (const pt of K.units[u.type]) { const m = new THREE.Mesh(pt.geometry, pt.material); m.castShadow = true; mesh.add(m); } }
        else { mesh = new THREE.Mesh(unitG[u.type], vc); mesh.castShadow = true; }
        const ring = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: 0x7cfc4a, transparent: true, opacity: 0.95, depthWrite: false })); ring.renderOrder = 5;
        const shadow = new THREE.Mesh(discG, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false })); shadow.renderOrder = 1;
        const gauge = new THREE.Group(), bg = new THREE.Mesh(barG, new THREE.MeshBasicMaterial({ color: 0x14161f, transparent: true, opacity: 0.8, depthTest: false })), fill = new THREE.Mesh(barG, new THREE.MeshBasicMaterial({ color: 0x4fc3ff, depthTest: false })), hp = new THREE.Mesh(barG, new THREE.MeshBasicMaterial({ color: 0x7cfc4a, depthTest: false }));
        bg.scale.set(0.9, 0.14, 1); bg.position.x = -0.45; fill.scale.set(0.84, 0.08, 1); fill.position.set(-0.42, 0, 0.001); hp.scale.set(0.84, 0.05, 1); hp.position.set(-0.42, -0.1, 0.001);
        for (const m of [bg, fill, hp]) m.renderOrder = 9;
        gauge.add(bg, fill, hp);
        o = { mesh, ring, shadow, gauge, fill, hp, rotor: null, bucket: null, bob: Math.random() * 6 };
        if (u.type === 'heli') { o.rotor = new THREE.Mesh(rotorG, vc); o.rotor.position.y = 0.36; mesh.add(o.rotor); o.bucket = new THREE.Mesh(bucketG, vc); o.bucket.castShadow = true; }
        V.group.add(mesh, ring, shadow, gauge); if (o.bucket) V.group.add(o.bucket);
        V.units.set(u.id, o);
      }
      const gy = V.surf(u.x, u.y), air = u.type === 'heli';
      const y = air ? gy + u.z + 0.4 * Math.sin(time * 2 + o.bob) * 0.15 : gy + (u.type === 'crew' && u.moving ? Math.abs(Math.sin(time * 9 + o.bob)) * 0.04 : 0);
      o.mesh.position.set(u.x, y, u.y);
      o.mesh.rotation.set(air && u.moving ? 0 : 0, -u.hd, air && u.moving ? -0.15 : 0, 'YXZ');
      o.mesh.scale.setScalar(k * (air ? 1.15 : 1));
      if (o.rotor) o.rotor.rotation.y = time * 28;
      if (o.bucket) { o.bucket.position.set(u.x, y - 0.95 * k, u.y); o.bucket.scale.setScalar(k); o.bucket.visible = true; o.bucket.material = vc; }
      o.ring.visible = !!u.sel; o.ring.position.set(u.x, gy + 0.05, u.y); o.ring.scale.setScalar(k * (u.type === 'bus' ? 1.3 : 1));
      o.shadow.visible = air; o.shadow.position.set(u.x, gy + 0.03, u.y); o.shadow.scale.setScalar(k * 0.9);
      const S = { engine: 100, heli: 1 }[u.type];
      o.gauge.visible = !!u.sel || (S && u.water < S * 0.3 && opts.showGauges) || u.hp < 99;
      if (o.gauge.visible) {
        o.gauge.position.set(u.x, y + (air ? 0.7 : 0.85) * k, u.y); o.gauge.quaternion.copy(camera.quaternion); o.gauge.scale.setScalar(k * 0.9);
        o.fill.visible = !!S; if (S) o.fill.scale.x = 0.84 * Math.max(0.02, u.water / S);
        const mh = { engine: 100, crew: 100, dozer: 150, heli: 100, bus: 100, police: 100 }[u.type];
        o.hp.scale.x = 0.84 * Math.max(0.02, u.hp / mh); o.hp.material.color.setHex(u.hp / mh > 0.5 ? 0x7cfc4a : 0xff5a3c);
      }
    }
    for (const [id, o] of V.units) if (!seen.has(id)) { V.group.remove(o.mesh, o.ring, o.shadow, o.gauge); if (o.bucket) V.group.remove(o.bucket); for (const m of [o.ring, o.shadow, o.fill, o.hp]) m.material.dispose(); o.gauge.children[0].material.dispose(); V.units.delete(id); }
  }
  function syncPlanes() {
    const sim = V.sim, seen = new Set();
    for (const p of sim.planes) {
      seen.add(p.id);
      let m = V.planes.get(p.id);
      if (!m) { m = new THREE.Mesh(planeG, vc); m.castShadow = true; m.scale.setScalar(1.4); V.group.add(m); V.planes.set(p.id, m); }
      const x = p.x0 + p.dx * p.s, y = p.y0 + p.dy * p.s;
      const alt = 3.2 + Math.max(0, -p.s) * 0.12 + Math.max(0, p.s - p.len) * 0.16;
      m.position.set(x, V.surf(clamp(x, 0, V.sim.W - 0.01), clamp(y, 0, V.sim.H - 0.01)) + alt, y);
      m.rotation.set(0, -Math.atan2(p.dy, p.dx), 0);
    }
    for (const [id, m] of V.planes) if (!seen.has(id)) { V.group.remove(m); V.planes.delete(id); }
  }

  function drawBreak(i) {
    const { W } = V.sim.map, x = (i % W) * PX, y = ((i / W) | 0) * PX, c = V.ctx;
    c.fillStyle = '#8a6a45'; c.fillRect(x - 0.5, y - 0.5, PX + 1, PX + 1);
    c.fillStyle = 'rgba(60,40,22,0.45)';
    for (let k = 0; k < 6; k++) c.fillRect(x + hashf(i, k, 1) * (PX - 2), y + hashf(i, k, 2) * (PX - 2), 2, 1.5);
    c.fillStyle = 'rgba(190,160,110,0.35)'; c.fillRect(x + 1, y + PX * 0.45, PX - 2, 1);
  }

  // ---- previews while the player draws ----
  function showDrag(pts) {
    if (!V) return;
    if (!pts || pts.length < 2) { V.dragLine.visible = false; return; }
    const P = V.dragGeo.attributes.position.array; let n = 0;
    for (const [x, y] of pts) { if (n >= 400) break; P[n * 3] = x; P[n * 3 + 1] = V.surf(x, y) + 0.15; P[n * 3 + 2] = y; n++; }
    V.dragGeo.setDrawRange(0, n); V.dragGeo.attributes.position.needsUpdate = true; V.dragLine.visible = true;
  }
  function showRibbon(x0, y0, x1, y1, len) {
    if (!V) return;
    if (x0 === null) { V.ribbon.visible = false; return; }
    let dx = x1 - x0, dy = y1 - y0; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    const l = Math.min(len, Math.max(6, L)), P = V.ribbonGeo.attributes.position.array, nx = -dy * 1.25, ny = dx * 1.25;
    for (let k = 0; k <= 20; k++) { const s = (k / 20) * l, x = x0 + dx * s, y = y0 + dy * s; P.set([x + nx, V.surf(x + nx, y + ny) + 0.12, y + ny, x - nx, V.surf(x - nx, y - ny) + 0.12, y - ny], k * 6); }
    V.ribbonGeo.attributes.position.needsUpdate = true; V.ribbon.visible = true;
  }
  return {
    build, update, dispose, showDrag, showRibbon,
    get V() { return V; },
    groundAt(ray) { // march a ray over the height field
      if (!V) return null;
      const { W, H } = V.sim.map, o = ray.origin, d = ray.direction;
      let t = 0, prev = null;
      if (o.y > 12 && d.y < 0) t = Math.max(0, (o.y - 12) / -d.y);
      for (let k = 0; k < 2400; k++) {
        const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
        const g = V.surf(x, z);
        if (y <= g) {
          let a = prev ?? t - 0.25, b = t;
          for (let r = 0; r < 8; r++) { const m = (a + b) / 2, yy = o.y + d.y * m; if (yy <= V.surf(o.x + d.x * m, o.z + d.z * m)) b = m; else a = m; }
          const X = o.x + d.x * b, Z = o.z + d.z * b;
          return X >= 0 && Z >= 0 && X <= W && Z <= H ? { x: X, y: Z } : { x: clamp(X, 0, W - 0.01), y: clamp(Z, 0, H - 0.01), outside: true };
        }
        prev = t; t += 0.25;
        if (y < -4) break;
      }
      return null;
    },
  };
}

function paintGround(ctx, sim, night) {
  const M = sim.map, { W, H, N, type, h } = M, seed = sim.def.seed;
  const small = document.createElement('canvas'); small.width = W; small.height = H;
  const sc = small.getContext('2d'), img = sc.createImageData(W, H);
  const BASE = {
    [T.NONE]: [150, 140, 120], [T.GRASS]: [150, 176, 86], [T.CROP]: [214, 190, 102], [T.BRUSH]: [118, 132, 70], [T.FOREST]: [70, 98, 52], [T.TOWN]: [138, 172, 92],
    [T.HOUSE]: [128, 160, 86], [T.ROAD]: [128, 152, 84], [T.WATER]: [52, 96, 104], [T.ROCK]: [142, 136, 124], [T.PAD]: [170, 165, 150], [T.SAND]: [214, 200, 150],
  };
  for (let i = 0; i < N; i++) {
    let c = BASE[type[i]]; const n = hashf(i, 1, seed) - 0.5, hh = h[i] / Math.max(1, M.relief);
    if (M.bridge[i]) c = BASE[T.WATER];
    const k = 1 + n * 0.09 + (hh - 0.5) * 0.08, dry = type[i] === T.GRASS ? (hashf(i >> 3, 2, seed) - 0.5) * 18 : 0;
    img.data[i * 4] = clamp(c[0] * k + dry, 0, 255); img.data[i * 4 + 1] = clamp(c[1] * k + dry * 0.5, 0, 255); img.data[i * 4 + 2] = clamp(c[2] * k - dry * 0.3, 0, 255); img.data[i * 4 + 3] = 255;
  }
  sc.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(small, 0, 0, W * PX, H * PX);
  const r = (i, k) => hashf(i, k, seed + 9);
  // texture details per cell
  for (let i = 0; i < N; i++) {
    const t = type[i], x = (i % W) * PX, y = ((i / W) | 0) * PX;
    if (t === T.GRASS || t === T.TOWN || t === T.BRUSH) {
      for (let k = 0; k < 5; k++) { ctx.fillStyle = r(i, k) < 0.5 ? 'rgba(255,255,210,0.13)' : 'rgba(40,60,20,0.14)'; ctx.fillRect(x + r(i, k + 9) * PX, y + r(i, k + 19) * PX, 1.6, 1.6); }
    } else if (t === T.FOREST) {
      for (let k = 0; k < 6; k++) { ctx.fillStyle = r(i, k) < 0.6 ? 'rgba(30,45,20,0.3)' : 'rgba(120,90,50,0.2)'; ctx.fillRect(x + r(i, k + 9) * PX, y + r(i, k + 19) * PX, 2, 2); }
    } else if (t === T.CROP) {
      ctx.fillStyle = 'rgba(150,120,50,0.42)'; for (let k = 1; k < PX; k += 3) ctx.fillRect(x, y + k, PX, 1);
      ctx.fillStyle = 'rgba(255,240,170,0.25)'; for (let k = 2; k < PX; k += 3) ctx.fillRect(x, y + k, PX, 1);
    } else if (t === T.ROCK) {
      ctx.fillStyle = 'rgba(90,86,80,0.35)'; ctx.fillRect(x + r(i, 3) * 4, y + r(i, 4) * 4, 4, 3);
    } else if (t === T.SAND) {
      for (let k = 0; k < 4; k++) { ctx.fillStyle = 'rgba(170,150,100,0.3)'; ctx.fillRect(x + r(i, k + 9) * PX, y + r(i, k + 19) * PX, 1.4, 1.4); }
    } else if (t === T.WATER && !M.bridge[i]) {
      ctx.fillStyle = 'rgba(20,50,70,0.25)'; ctx.fillRect(x, y, PX, PX);
    }
  }
  // house plots: a little paving in front
  for (const o of M.houses) { const x = (o.x - 0.5) * PX, y = (o.y - 0.5) * PX; ctx.fillStyle = o.kind === 'barn' || o.kind === 'farm' ? 'rgba(170,140,95,0.6)' : 'rgba(205,195,170,0.55)'; ctx.fillRect(x + 1, y + 1, PX - 2, PX - 2); }
  // the station yard
  const pad = M.base.pad;
  ctx.fillStyle = '#bdb6a6'; ctx.fillRect((pad.x - 1.5) * PX, (pad.y - 1.5) * PX, PX * 3, PX * 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.2; ctx.strokeRect((pad.x - 1.4) * PX, (pad.y - 1.4) * PX, PX * 2.8, PX * 2.8);
  // roads: smoothed polylines through the cell centres
  const roads = M.roads.slice().sort((a, b) => (a.kind === 'track') - (b.kind === 'track'));
  const tracePath = (cells) => {
    const pts = cells.map((c) => [((c % W) + 0.5) * PX, (((c / W) | 0) + 0.5) * PX]);
    let p = pts;
    for (let it = 0; it < 2; it++) { const q = [p[0]]; for (let k = 0; k < p.length - 1; k++) { const a = p[k], b = p[k + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(p[p.length - 1]); p = q; }
    ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); for (const [x, y] of p) ctx.lineTo(x, y);
  };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const pass of [0, 1, 2]) for (const rd of roads) {
    const track = rd.kind === 'track';
    if (track && pass === 2) continue;
    tracePath(rd.cells);
    if (pass === 0) { ctx.strokeStyle = track ? 'rgba(120,96,60,0.55)' : '#6e6a5e'; ctx.lineWidth = PX * (track ? 0.75 : 1.02); }
    else if (pass === 1) { ctx.strokeStyle = track ? '#b49a6c' : '#55565b'; ctx.lineWidth = PX * (track ? 0.5 : 0.8); }
    else { if (rd.kind !== 'road') continue; ctx.strokeStyle = 'rgba(246,214,90,0.8)'; ctx.lineWidth = 1; ctx.setLineDash([3, 4]); }
    ctx.stroke(); ctx.setLineDash([]);
  }
  // bridge decks are separate meshes; the helipad
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = `bold ${PX * 1.1}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.beginPath(); ctx.arc((pad.x + 0.9) * PX, (pad.y + 0.9) * PX, PX * 0.55, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  if (night) { ctx.fillStyle = 'rgba(0,10,30,0.08)'; ctx.fillRect(0, 0, W * PX, H * PX); }
}

function makeIcons() {
  const make = (n, bg, star) => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 76; const x = c.getContext('2d');
    x.fillStyle = bg; x.strokeStyle = '#14161f'; x.lineWidth = 4;
    x.beginPath(); x.moveTo(32, 74); x.lineTo(22, 58); x.lineTo(42, 58); x.closePath(); x.fill();
    x.beginPath(); x.roundRect(4, 4, 56, 56, 14); x.fill(); x.stroke();
    x.fillStyle = '#14161f';
    if (star) { x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 9 : 20; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill(); }
    else {
      x.beginPath(); x.arc(22, 20, 7, 0, Math.PI * 2); x.fill(); x.beginPath(); x.roundRect(14, 29, 16, 22, 6); x.fill();
      x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(n), 44, 37);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const res = [null], hot = [null];
  for (let n = 1; n <= 4; n++) { res.push(make(n, '#ffffff')); hot.push(make(n, '#ff6a4a')); }
  return { res, hot, star: make(0, '#ffd23f', true) };
}
