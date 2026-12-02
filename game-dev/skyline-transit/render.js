// The miniature city in three.js: a diorama slab of tiles, road and rail
// pieces chosen by their connections, monorail beams on pillars, instanced
// buildings (with shiny glass), trees, stations, and small cars, buses and
// trains sampled from the simulated flows. Overlays tint the map for traffic,
// transit coverage and land value. A tilt-shift pass gives the toy-town look.
import * as THREE from 'three';
import { N, NN, WATER, FOREST, Z_RES, Z_COM, Z_IND, P_PARK, P_CIVIC, TR_RAIL, TR_METRO, TR_MONO, MODES, CAP, xy } from './sim.js';
import { buildArchetypes, treeGeos, stationGeos, vehicleGeos } from './models.js';
import { hash4, clamp } from './util.js';

const C = new THREE.Color(), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
const hf = (a, b, c) => hash4(a, b, c) / 4294967296;
const TINT = { 1: [0xfff4e8, 0xffe9e2, 0xeaf3ff, 0xfffadc, 0xecf8ea, 0xf6ecff], 2: [0xeef5ff, 0xf4f4fa, 0xe8fbff, 0xfff6ea], 3: [0xf6f2ea, 0xebeef2, 0xf2f2f2] };
const ZONE_TILE = { 1: 0xb9e4a4, 2: 0xb4d6f2, 3: 0xf0dca4 };

function colorBox(w, h, d, x, y, z, hex) { const g = new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z).toNonIndexed(); const n = g.attributes.position.count, c = new Float32Array(n * 3); C.set(hex); for (let i = 0; i < n; i++) c.set([C.r, C.g, C.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g; }
function mergeG(gs) { let n = 0; for (const g of gs) n += g.attributes.position.count; const p = new Float32Array(n * 3), no = new Float32Array(n * 3), c = new Float32Array(n * 3); let o = 0; for (const g of gs) { p.set(g.attributes.position.array, o * 3); no.set(g.attributes.normal.array, o * 3); c.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; g.dispose(); } const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(p, 3)); out.setAttribute('normal', new THREE.BufferAttribute(no, 3)); out.setAttribute('color', new THREE.BufferAttribute(c, 3)); out.computeBoundingSphere(); return out; }
// road piece for a connection mask (1 north, 2 east, 4 south, 8 west)
function roadGeo(m) {
  const g = [colorBox(1, 0.03, 1, 0, 0, 0, 0x5b6371)];
  const SW = 0xdde1e6, cnt = [1, 2, 4, 8].filter((b) => m & b).length;
  const edge = { 1: [0, -0.43, 1, 0.14], 2: [0.43, 0, 0.14, 1], 4: [0, 0.43, 1, 0.14], 8: [-0.43, 0, 0.14, 1] };
  for (const b of [1, 2, 4, 8]) if (!(m & b)) { const [x, z, w, d] = edge[b]; g.push(colorBox(w, 0.045, d, x, 0, z, SW)); }
  for (const [x, z] of [[-0.43, -0.43], [0.43, -0.43], [0.43, 0.43], [-0.43, 0.43]]) g.push(colorBox(0.14, 0.045, 0.14, x, 0, z, SW));
  const WH = 0xf4f4f0;
  if (cnt <= 2) {
    if ((m & 1) && (m & 4)) for (const z of [-0.25, 0.25]) g.push(colorBox(0.035, 0.034, 0.22, 0, 0, z, WH));
    else if ((m & 2) && (m & 8)) for (const x of [-0.25, 0.25]) g.push(colorBox(0.22, 0.034, 0.035, x, 0, 0, WH));
    else for (const b of [1, 2, 4, 8]) if (m & b) { const [x, z] = { 1: [0, -0.3], 2: [0.3, 0], 4: [0, 0.3], 8: [-0.3, 0] }[b]; g.push(colorBox(b & 5 ? 0.035 : 0.2, 0.034, b & 5 ? 0.2 : 0.035, x, 0, z, WH)); }
  } else {
    // zebra crossings on each arm of a junction
    for (const b of [1, 2, 4, 8]) if (m & b) for (let k = -2; k <= 2; k++) { const o = k * 0.13; if (b & 5) g.push(colorBox(0.07, 0.034, 0.1, o, 0, b === 1 ? -0.4 : 0.4, WH)); else g.push(colorBox(0.1, 0.034, 0.07, b === 2 ? 0.4 : -0.4, 0, o, WH)); }
  }
  return mergeG(g);
}
function railGeo(m) {
  const g = [], arms = [1, 2, 4, 8].filter((b) => m & b);
  if (!arms.length) arms.push(1, 4);
  for (const b of arms) {
    const ns = b & 5, dir = b === 1 || b === 8 ? -1 : 1;
    const cx = ns ? 0 : dir * 0.25, cz = ns ? dir * 0.25 : 0, L = 0.56;
    g.push(colorBox(ns ? 0.34 : L, 0.03, ns ? L : 0.34, cx, 0.005, cz, 0xa59a8c));
    for (let k = -1; k <= 1; k++) { const o = k * 0.16 + dir * 0.25; g.push(colorBox(ns ? 0.3 : 0.05, 0.02, ns ? 0.05 : 0.3, ns ? 0 : o, 0.035, ns ? o : 0, 0x6b5440)); }
    for (const s of [-0.08, 0.08]) g.push(colorBox(ns ? 0.025 : L, 0.03, ns ? L : 0.025, ns ? s : cx, 0.04, ns ? cz : s, 0x3c3f46));
  }
  return mergeG(g);
}

export function createView(canvas, opts = {}) {
  let renderer;
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;
  const scene = new THREE.Scene();
  const bg = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 256; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#bfe3f6'); gr.addColorStop(0.55, '#eaf4f4'); gr.addColorStop(1, '#f7efe2'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  scene.background = bg;
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 600);
  const hemi = new THREE.HemisphereLight(0xe6f2ff, 0xb8a888, 1.7); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff3e2, 2.3);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const SUN = new THREE.Vector3(-0.55, 1, 0.35).normalize();
  // reflections for glass and water: a little sky
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene(); envScene.background = bg;
  const envMap = pm.fromScene(envScene, 0.04).texture;

  const disp = [];
  const own = (x) => { disp.push(x); return x; };
  const lambertV = own(new THREE.MeshLambertMaterial({ vertexColors: true }));
  const glassV = own(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.12, envMap, envMapIntensity: 1.25 }));

  // ---- diorama slab and tiles ----
  const slab = new THREE.Mesh(own(new THREE.BoxGeometry(N + 1.2, 2.2, N + 1.2).translate(N / 2, -1.12, N / 2)), [0, 1, 2, 3, 4, 5].map((k) => own(new THREE.MeshLambertMaterial({ color: k === 2 ? 0x8fb874 : 0xb38c64 }))));
  slab.receiveShadow = true; scene.add(slab);
  const rim = new THREE.Mesh(own(new THREE.BoxGeometry(N + 1.6, 0.5, N + 1.6).translate(N / 2, -2.4, N / 2)), own(new THREE.MeshLambertMaterial({ color: 0x8a6a4e })));
  scene.add(rim);
  const tileGeo = own(new THREE.PlaneGeometry(0.95, 0.95).rotateX(-Math.PI / 2));
  const tiles = new THREE.InstancedMesh(tileGeo, own(new THREE.MeshLambertMaterial({ color: 0xffffff })), NN);
  tiles.receiveShadow = true; scene.add(tiles);
  const waterMesh = new THREE.InstancedMesh(own(new THREE.PlaneGeometry(1.002, 1.002).rotateX(-Math.PI / 2)), own(new THREE.MeshStandardMaterial({ color: 0x2f9fd0, roughness: 0.12, metalness: 0.1, envMap, envMapIntensity: 0.7 })), NN);
  waterMesh.receiveShadow = true; scene.add(waterMesh);
  for (let i = 0; i < NN; i++) { const [x, y] = xy(i); M4.makeTranslation(x + 0.5, 0, y + 0.5); tiles.setMatrixAt(i, M4); }

  // ---- instanced groups that are rebuilt from the state ----
  function grow(mesh, need) { if (mesh.instanceMatrix.count >= need) return mesh; const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, Math.max(need, Math.ceil(mesh.instanceMatrix.count * 1.6))); im.castShadow = mesh.castShadow; im.receiveShadow = mesh.receiveShadow; im.frustumCulled = false; im.name = mesh.name; mesh.parent.add(im); mesh.removeFromParent(); mesh.dispose(); return im; }
  const group = new THREE.Group(); scene.add(group);
  const mk = (geo, mat, cap, shadow = true, name = '') => { const im = new THREE.InstancedMesh(geo, mat, cap); im.count = 0; im.castShadow = shadow; im.receiveShadow = true; im.frustumCulled = false; im.name = name; group.add(im); return im; };
  const roadMeshes = []; for (let m = 0; m < 16; m++) roadMeshes.push(mk(own(roadGeo(m)), lambertV, 64, false, 'road'));
  const railMeshes = []; for (let m = 0; m < 16; m++) railMeshes.push(mk(own(railGeo(m)), lambertV, 16, false, 'rail'));
  const pillarGeo = own(colorBox(0.12, 1.45, 0.12, 0, 0, 0, 0xe4e6ea)), beamGeo = own(colorBox(0.2, 0.14, 1, 0, 1.45, 0, 0xf2f3f5));
  let pillars = mk(pillarGeo, lambertV, 64, true, 'pillar'), beams = mk(beamGeo, lambertV, 64, true, 'beam');
  const bridgeGeo = own(colorBox(0.16, 0.5, 0.16, 0, -0.5, 0, 0xb8b2a8));
  let bridgePillars = mk(bridgeGeo, lambertV, 16, true, 'bridge');
  const lightPole = own(mergeG([colorBox(0.03, 0.34, 0.03, 0, 0, 0, 0x50565f), colorBox(0.05, 0.1, 0.05, 0, 0.32, 0, 0x30343a)])), lampGeo = own(colorBox(0.035, 0.035, 0.06, 0, 0.36, 0.03, 0xffffff));
  let poles = mk(lightPole, lambertV, 64, false, 'pole'), lamps = mk(lampGeo, own(new THREE.MeshBasicMaterial({ color: 0xffffff })), 64, false, 'lamp');
  const A = buildArchetypes(); for (const k in A) { own(A[k].matte); if (A[k].glass) own(A[k].glass); }
  const bmesh = {}; for (const k in A) bmesh[k] = { matte: mk(A[k].matte, lambertV, 32, true, 'b-' + k), glass: A[k].glass ? mk(A[k].glass, glassV, 32, true, 'g-' + k) : null };
  const TG = treeGeos().map(own); let treeMeshes = TG.map((g) => mk(g, lambertV, 256, true, 'tree'));
  const SG = stationGeos(), stMesh = {};
  for (const k in SG) { stMesh[k] = {}; for (const part of ['matte', 'glass', 'accent']) if (SG[k][part]) { own(SG[k][part]); stMesh[k][part] = mk(SG[k][part], part === 'glass' ? glassV : part === 'accent' ? own(new THREE.MeshLambertMaterial({ color: 0xffffff })) : lambertV, 16, true, 'st-' + k); } }
  const VG = vehicleGeos(); for (const k in VG) own(VG[k]);
  const vehMat = own(new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.2, envMap, envMapIntensity: 0.6 }));
  const cars = mk(VG.car, vehMat, 420, true, 'car'), buses = mk(VG.bus, vehMat, 80, true, 'bus'), trains = mk(VG.train, vehMat, 160, true, 'train'), monos = mk(VG.mono, vehMat, 120, true, 'mono');
  // overlay quads, line ribbons, previews
  const overlayMat = own(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.62, depthWrite: false }));
  const overlay = new THREE.InstancedMesh(own(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), overlayMat, NN); overlay.visible = false; overlay.renderOrder = 3; overlay.frustumCulled = false; scene.add(overlay);
  for (let i = 0; i < NN; i++) { const [x, y] = xy(i); M4.makeTranslation(x + 0.5, 0.075, y + 0.5); overlay.setMatrixAt(i, M4); }
  const prevMat = own(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }));
  let preview = new THREE.InstancedMesh(own(new THREE.BoxGeometry(0.96, 0.16, 0.96).translate(0, 0.08, 0)), prevMat, 4096); preview.count = 0; preview.renderOrder = 4; preview.frustumCulled = false; scene.add(preview);
  const hover = new THREE.Mesh(own(new THREE.BoxGeometry(1.02, 0.06, 1.02)), own(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false }))); hover.visible = false; hover.renderOrder = 5; scene.add(hover);
  const lineGroup = new THREE.Group(); scene.add(lineGroup);
  const prevLine = new THREE.Group(); scene.add(prevLine);

  // ---- tilt-shift ----
  const post = (() => {
    const uniforms = { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uFocus: { value: 0.5 }, uBand: { value: 0.2 }, uMax: { value: 5 } };
    const mat = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus, uBand, uMax; varying vec2 vUv;
        void main(){ float d = abs(vUv.y - uFocus); float rad = smoothstep(uBand, uBand + 0.35, d) * uMax; vec3 c = texture2D(tDiffuse, vUv).rgb;
          if (rad > 0.4) { vec3 acc = c; for (int i = 0; i < 10; i++) { float fi = float(i); float a = fi * 2.39996, r = sqrt((fi + 0.5) / 10.0) * rad; acc += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * r / uRes).rgb; } c = acc / 11.0; }
          vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.35; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.1);
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }` });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    const quad = new THREE.Mesh(geo, mat); quad.frustumCulled = false; const ps = new THREE.Scene(); ps.add(quad); const pc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    let rt = null, on = true, w = 1, h = 1, samples = 4;
    return {
      uniforms, get on() { return on; },
      set(enabled, s) { on = enabled; samples = s; if (rt) { rt.dispose(); rt = null; } },
      size(W2, H2) { w = W2; h = H2; uniforms.uRes.value.set(w, h); if (rt) rt.setSize(w, h); },
      render() {
        if (!on) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
        if (!rt) { rt = new THREE.WebGLRenderTarget(w, h, { samples, colorSpace: THREE.SRGBColorSpace, type: THREE.UnsignedByteType }); uniforms.tDiffuse.value = rt.texture; }
        renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(ps, pc);
      },
    };
  })();

  // ---- camera ----
  const view = { yaw: Math.PI / 4, yawT: Math.PI / 4, pitch: 0.64, zoom: 15, zoomT: 15, tx: 32, tz: 32, txT: 32, tzT: 32 };
  let aspect = 1, pr = 1;
  function resize(w, h, ratio) {
    aspect = w / h; pr = ratio; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); post.size(Math.round(w * ratio), Math.round(h * ratio));
  }
  function placeCamera() {
    const z = view.zoom * (aspect < 0.8 ? 1.25 : 1);
    camera.left = -z * aspect; camera.right = z * aspect; camera.top = z; camera.bottom = -z; camera.updateProjectionMatrix();
    const d = 160, cp = Math.cos(view.pitch);
    camera.position.set(view.tx + Math.sin(view.yaw) * cp * d, Math.sin(view.pitch) * d, view.tz + Math.cos(view.yaw) * cp * d);
    camera.lookAt(view.tx, 0, view.tz); camera.updateMatrixWorld();
    // the sun's shadow box covers what is on screen
    const half = z * Math.max(aspect, 1) * 1.25 + 4;
    sun.target.position.set(view.tx, 0, view.tz); sun.position.copy(sun.target.position).addScaledVector(SUN, 90);
    const sc = sun.shadow.camera; if (Math.abs(sc.right - half) > half * 0.1) { sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.near = 1; sc.far = 220; sc.updateProjectionMatrix(); }
    post.uniforms.uMax.value = 4.5 * pr; post.uniforms.uBand.value = clamp(0.18 + (view.zoom - 10) * 0.004, 0.16, 0.32);
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  function pick(cx, cy, rect) {
    ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!ray.ray.intersectPlane(plane, hit)) return -1;
    const x = Math.floor(hit.x), y = Math.floor(hit.z);
    return x < 0 || y < 0 || x >= N || y >= N ? -1 : y * N + x;
  }

  // ---- rebuild static layers from the state ----
  const born = new Float32Array(NN).fill(-99), lastLvl = new Uint8Array(NN), lastZone = new Uint8Array(NN);
  let clock = 0, overlayMode = 'none', S0 = null, anim = [];
  const archetypeOf = (S, i) => { if (S.park[i] === P_CIVIC) return 'civic'; const l = S.lvl[i], z = S.zone[i]; if (!l || !z) return null; return (z === Z_RES ? 'r' : z === Z_COM ? 'c' : 'i') + l; };
  function facing(S, i) { const [x, y] = xy(i); if (y < N - 1 && S.road[i + N]) return 0; if (x < N - 1 && S.road[i + 1]) return Math.PI / 2; if (y > 0 && S.road[i - N]) return Math.PI; if (x > 0 && S.road[i - 1]) return -Math.PI / 2; return (hash4(i, 3) & 3) * Math.PI / 2; }
  function rebuildTiles(S) {
    for (let i = 0; i < NN; i++) {
      const t = S.terrain[i], [x, y] = xy(i);
      if (t === WATER && !S.road[i]) { M4.makeScale(0, 0, 0); tiles.setMatrixAt(i, M4); M4.makeTranslation(x + 0.5, -0.03, y + 0.5); waterMesh.setMatrixAt(i, M4); continue; }
      M4.makeScale(0, 0, 0); waterMesh.setMatrixAt(i, M4);
      if (t === WATER) { M4.makeScale(0, 0, 0); tiles.setMatrixAt(i, M4); M4.makeTranslation(x + 0.5, -0.03, y + 0.5); waterMesh.setMatrixAt(i, M4); continue; }
      M4.makeTranslation(x + 0.5, 0, y + 0.5); tiles.setMatrixAt(i, M4);
      let col = t === FOREST ? 0x8cc47a : 0xa5d68c;
      if (S.park[i] === P_PARK) col = 0x86d074; else if (S.zone[i] && !S.lvl[i]) col = ZONE_TILE[S.zone[i]]; else if (S.zone[i]) col = 0xc8d4c0;
      C.set(col); const v = hf(i, 7) * 0.06; C.offsetHSL(0, 0, v - 0.03); tiles.setColorAt(i, C);
    }
    tiles.instanceMatrix.needsUpdate = true; tiles.instanceColor.needsUpdate = true; waterMesh.instanceMatrix.needsUpdate = true;
  }
  function rebuildRoads(S) {
    const cnt = new Array(16).fill(0), lists = Array.from({ length: 16 }, () => []);
    let nb = 0, np = 0; const bp = [], pp = [];
    for (let i = 0; i < NN; i++) {
      if (!S.road[i]) continue;
      const [x, y] = xy(i);
      const m = (y > 0 && S.road[i - N] ? 1 : 0) | (x < N - 1 && S.road[i + 1] ? 2 : 0) | (y < N - 1 && S.road[i + N] ? 4 : 0) | (x > 0 && S.road[i - 1] ? 8 : 0);
      lists[m].push(i);
      if (S.terrain[i] === WATER) bp.push(i);
      if (S.deg[i] >= 3) pp.push(i);
    }
    for (let m = 0; m < 16; m++) {
      roadMeshes[m] = grow(roadMeshes[m], lists[m].length);
      const im = roadMeshes[m]; im.count = lists[m].length; im.userData.tiles = lists[m];
      lists[m].forEach((i, k) => { const [x, y] = xy(i); M4.makeTranslation(x + 0.5, S.terrain[i] === WATER ? 0.06 : 0, y + 0.5); im.setMatrixAt(k, M4); im.setColorAt(k, C.set(0xffffff)); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      cnt[m] = lists[m].length;
    }
    bridgePillars = grow(bridgePillars, bp.length); bridgePillars.count = bp.length;
    bp.forEach((i, k) => { const [x, y] = xy(i); M4.makeTranslation(x + 0.5, 0.06, y + 0.5); bridgePillars.setMatrixAt(k, M4); }); bridgePillars.instanceMatrix.needsUpdate = true;
    poles = grow(poles, pp.length); lamps = grow(lamps, pp.length); poles.count = lamps.count = pp.length; poles.userData.tiles = pp;
    pp.forEach((i, k) => { const [x, y] = xy(i); M4.makeTranslation(x + 0.9, 0.04, y + 0.9); poles.setMatrixAt(k, M4); lamps.setMatrixAt(k, M4); lamps.setColorAt(k, C.set(0x5bea6a)); });
    poles.instanceMatrix.needsUpdate = true; lamps.instanceMatrix.needsUpdate = true; if (lamps.instanceColor) lamps.instanceColor.needsUpdate = true;
    void nb; void np;
  }
  function rebuildTracks(S) {
    const lists = Array.from({ length: 16 }, () => []), mono = [], beam = [];
    for (let i = 0; i < NN; i++) {
      const t = S.track[i]; if (!t) continue;
      const [x, y] = xy(i);
      if (t & TR_RAIL) { const r = (j) => j >= 0 && j < NN && S.track[j] & TR_RAIL; const m = (y > 0 && r(i - N) ? 1 : 0) | (x < N - 1 && r(i + 1) ? 2 : 0) | (y < N - 1 && r(i + N) ? 4 : 0) | (x > 0 && r(i - 1) ? 8 : 0); lists[m].push(i); }
      if (t & TR_MONO) { mono.push(i); const r = (j) => S.track[j] & TR_MONO; if (x < N - 1 && r(i + 1)) beam.push([i, 0]); if (y < N - 1 && r(i + N)) beam.push([i, 1]); }
    }
    // only beams between consecutive monorail stops are real; neighbours on different lines still join (fine at this scale)
    for (let m = 0; m < 16; m++) { railMeshes[m] = grow(railMeshes[m], lists[m].length); const im = railMeshes[m]; im.count = lists[m].length; lists[m].forEach((i, k) => { const [x, y] = xy(i); M4.makeTranslation(x + 0.5, S.road[i] ? 0.03 : 0, y + 0.5); im.setMatrixAt(k, M4); }); im.instanceMatrix.needsUpdate = true; }
    pillars = grow(pillars, mono.length); pillars.count = mono.length; mono.forEach((i, k) => { const [x, y] = xy(i); M4.makeTranslation(x + 0.5, 0, y + 0.5); pillars.setMatrixAt(k, M4); }); pillars.instanceMatrix.needsUpdate = true;
    beams = grow(beams, beam.length); beams.count = beam.length;
    beam.forEach(([i, d], k) => { const [x, y] = xy(i); Q.setFromAxisAngle(UP, d ? 0 : Math.PI / 2); V.set(x + 0.5 + (d ? 0 : 0.5), 0, y + 0.5 + (d ? 0.5 : 0)); SC.set(1, 1, 1); M4.compose(V, Q, SC); beams.setMatrixAt(k, M4); });
    beams.instanceMatrix.needsUpdate = true;
    // stations
    const per = { rail: [], metro: [], mono: [], bus: [] };
    for (const L of S.lines) for (const t of L.stops) per[L.mode].push([t, L.color, L]);
    for (const k in per) {
      const list = per[k], parts = stMesh[k];
      for (const part in parts) {
        parts[part] = grow(parts[part], list.length); const im = parts[part]; im.count = list.length;
        list.forEach(([t, col, L], j) => {
          const [x, y] = xy(t); let rot = 0;
          if (k === 'rail' || k === 'mono') { const p = L.path, at = p.indexOf(t), nb = p[at + 1] ?? p[at - 1]; if (nb !== undefined && Math.abs(nb - t) === 1) rot = 0; else rot = Math.PI / 2; }
          else if (k === 'bus') rot = (hash4(t, 1) & 1) * Math.PI / 2;
          Q.setFromAxisAngle(UP, rot); V.set(x + 0.5 + (k === 'bus' ? 0.32 : 0), S.road[t] && k !== 'bus' ? 0.03 : 0, y + 0.5 + (k === 'bus' ? 0.32 : 0)); SC.set(1, 1, 1); M4.compose(V, Q, SC); im.setMatrixAt(j, M4);
          if (part === 'accent') im.setColorAt(j, C.set(col));
        });
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      }
    }
    rebuildLines(S);
  }
  function rebuildLines(S) {
    for (const c of [...lineGroup.children]) { c.geometry.dispose(); c.material.dispose(); c.removeFromParent(); }
    for (const L of S.lines) {
      const pts = []; const y = L.mode === 'mono' ? 1.62 : 0.1 + (L.id % 4) * 0.01;
      const off = ((L.id % 3) - 1) * 0.12;
      for (const t of L.path) { const [x, z] = xy(t); pts.push(new THREE.Vector3(x + 0.5 + off, y, z + 0.5 + off)); }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = L.mode === 'metro' || L.mode === 'bus' ? new THREE.LineDashedMaterial({ color: L.color, dashSize: 0.4, gapSize: 0.25, linewidth: 2 }) : new THREE.LineBasicMaterial({ color: L.color, linewidth: 2 });
      const line = new THREE.Line(geo, mat); if (mat.isLineDashedMaterial) line.computeLineDistances();
      line.userData.mode = L.mode; line.renderOrder = 6; lineGroup.add(line);
    }
    lineGroup.children.forEach((l) => { l.visible = overlayMode === 'transit'; });
  }
  function rebuildBuildings(S, animate) {
    const lists = {}; for (const k in A) lists[k] = [];
    const trees = [[], [], []];
    for (let i = 0; i < NN; i++) {
      const a = archetypeOf(S, i);
      if (S.lvl[i] !== lastLvl[i] || S.zone[i] !== lastZone[i]) { if (animate && S.lvl[i] > lastLvl[i]) born[i] = clock; lastLvl[i] = S.lvl[i]; lastZone[i] = S.zone[i]; }
      if (a) lists[a].push(i);
      if ((S.terrain[i] === FOREST && !S.zone[i] && !S.road[i] && !S.track[i] && !S.park[i]) || S.park[i] === P_PARK) {
        const n = S.park[i] === P_PARK ? 2 : 3;
        for (let k = 0; k < n; k++) trees[hash4(i, k, 9) % 3].push([i, k]);
      }
    }
    anim = [];
    for (const k in A) {
      const list = lists[k], parts = bmesh[k];
      for (const part of ['matte', 'glass']) {
        if (!parts[part]) continue;
        parts[part] = grow(parts[part], list.length); const im = parts[part]; im.count = list.length;
        list.forEach((i, j) => {
          const [x, y] = xy(i), v = S.vari[i];
          const hs = k === 'civic' ? 1 : 0.82 + (v % 7) * 0.06;
          const t = clamp((clock - born[i]) / 0.7, 0, 1), e = 1 - (1 - t) ** 3;
          if (t < 1 && part === 'matte') anim.push([k, j, i, hs]);
          Q.setFromAxisAngle(UP, facing(S, i)); V.set(x + 0.5, 0, y + 0.5); SC.set(1, hs * Math.max(0.02, e), 1); M4.compose(V, Q, SC); im.setMatrixAt(j, M4);
          const tints = TINT[S.zone[i]] || [0xffffff]; im.setColorAt(j, C.set(part === 'glass' ? 0xffffff : tints[v % tints.length]));
        });
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      }
    }
    trees.forEach((list, ti) => {
      treeMeshes[ti] = grow(treeMeshes[ti], list.length); const im = treeMeshes[ti]; im.count = list.length;
      list.forEach(([i, k], j) => { const [x, y] = xy(i), ox = hf(i, k, 1) * 0.7 + 0.15, oz = hf(i, k, 2) * 0.7 + 0.15, s = 0.75 + hf(i, k, 3) * 0.6; Q.setFromAxisAngle(UP, hf(i, k, 4) * 6.3); V.set(x + ox, 0, y + oz); SC.set(s, s, s); M4.compose(V, Q, SC); im.setMatrixAt(j, M4); im.setColorAt(j, C.setHSL(0.27 + hf(i, k, 5) * 0.08, 0.35, 0.72 + hf(i, k, 6) * 0.2)); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    });
  }
  function animateBuildings() {
    if (!anim.length) return;
    const still = [];
    for (const [k, j, i, hs] of anim) {
      const [x, y] = xy(i), t = clamp((clock - born[i]) / 0.7, 0, 1), e = 1 - (1 - t) ** 3;
      Q.setFromAxisAngle(UP, facing(S0, i)); V.set(x + 0.5, 0, y + 0.5); SC.set(1, hs * Math.max(0.02, e), 1); M4.compose(V, Q, SC);
      for (const part of ['matte', 'glass']) { const im = bmesh[k][part]; if (im && j < im.count) { im.setMatrixAt(j, M4); im.instanceMatrix.needsUpdate = true; } }
      if (t < 1) still.push([k, j, i, hs]);
    }
    anim = still;
  }
  // ---- overlays and congestion tint ----
  function applyColors(S) {
    for (let m = 0; m < 16; m++) {
      const im = roadMeshes[m], list = im.userData.tiles || [];
      list.forEach((i, k) => {
        const [x, y] = xy(i), vc = Math.max(S.flow[i * 2], S.flow[i * 2 + 1], x > 0 ? S.flow[(i - 1) * 2] : 0, y > 0 ? S.flow[(i - N) * 2 + 1] : 0) / CAP;
        if (overlayMode === 'traffic') C.setRGB(1, 1, 1).lerp(vc < 0.6 ? C2.set(0x5fd46a) : vc < 1 ? C2.set(0xf5c542) : C2.set(0xf0503c), 0.85);
        else if (vc > 1) C.setRGB(1, 1, 1).lerp(C2.set(0xff7a68), clamp((vc - 1) * 0.6, 0.12, 0.5));
        else C.setRGB(1, 1, 1);
        im.setColorAt(k, C);
      });
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
    overlay.visible = overlayMode !== 'none';
    if (overlayMode === 'none') return;
    const cover = new Float32Array(NN);
    if (overlayMode === 'transit') {
      for (const L of S.lines) { const r = MODES[L.mode].walk; for (const t of L.stops) { const [sx, sy] = xy(t); for (let y = Math.max(0, sy - 5); y <= Math.min(N - 1, sy + 5); y++) for (let x = Math.max(0, sx - 5); x <= Math.min(N - 1, sx + 5); x++) { const d = Math.hypot(x - sx, y - sy); if (d <= r) cover[y * N + x] = Math.max(cover[y * N + x], L.mode === 'bus' ? 0.5 : 1); } } }
    }
    for (let i = 0; i < NN; i++) {
      if (overlayMode === 'traffic') C.set(0x2a3344);
      else if (overlayMode === 'transit') { C.set(cover[i] >= 1 ? 0x3d8ef0 : cover[i] > 0 ? 0x8fc0f4 : 0x2a3344); }
      else { const v = S.lv[i]; C.setHSL(0.02 + v * 0.33, 0.75, 0.48); }
      overlay.setColorAt(i, C);
    }
    overlay.instanceColor.needsUpdate = true;
    overlayMat.opacity = overlayMode === 'value' ? 0.6 : overlayMode === 'transit' ? 0.5 : 0.45;
  }
  const C2 = new THREE.Color();

  // ---- vehicles ----
  const agents = [];
  let edgeCDF = null, edgeIdx = null, totalFlow = 0;
  function buildCDF(S) {
    const ids = [], acc = []; let sum = 0;
    for (let e = 0; e < NN * 2; e++) { const f = S.flow[e]; if (f > 3 && S.edgeT[e] < Infinity) { sum += f; ids.push(e); acc.push(sum); } }
    edgeIdx = ids; edgeCDF = acc; totalFlow = sum;
  }
  function spawnAgent(S, a) {
    if (!edgeCDF || !edgeCDF.length) { a.on = false; return; }
    const r = Math.random() * totalFlow; let lo = 0, hi = edgeCDF.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (edgeCDF[m] < r) lo = m + 1; else hi = m; }
    const e = edgeIdx[lo], i = e >> 1, j = e & 1 ? i + N : i + 1;
    if (Math.random() < 0.5) { a.from = i; a.to = j; } else { a.from = j; a.to = i; }
    a.t = Math.random(); a.on = true; a.life = 6 + Math.random() * 16; a.col = [0xe8505b, 0x2f8fde, 0xf5f5f5, 0x3a3f4a, 0xf5c542, 0x7ac0a8, 0xff8a5c, 0xb7c0cc][(Math.random() * 8) | 0];
  }
  function stepAgents(S, dt, simSpeed) {
    const want = Math.min(cars.instanceMatrix.count, Math.round(Math.min(400, totalFlow / 18)));
    while (agents.length < want) { const a = {}; spawnAgent(S, a); agents.push(a); }
    if (agents.length > want) agents.length = want;
    let n = 0;
    for (const a of agents) {
      if (!a.on) { spawnAgent(S, a); if (!a.on) continue; }
      const e = Math.min(a.from, a.to) * 2 + (Math.abs(a.to - a.from) === N ? 1 : 0), et = S.edgeT[e];
      if (!(et < Infinity) || !S.road[a.from] || !S.road[a.to]) { spawnAgent(S, a); continue; }
      a.t += dt * (0.42 / et) * 1.6 * (simSpeed ? 1 : 0.15);
      a.life -= dt;
      if (a.t >= 1) {
        // carry on to a neighbouring road, weighted by flow, avoiding U-turns
        const c = a.to, opts = [], w = [];
        for (const nb of [c - N, c + 1, c + N, c - 1]) { if (nb < 0 || nb >= NN || nb === a.from || !S.road[nb] || (Math.abs(nb - c) === 1 && Math.floor(nb / N) !== Math.floor(c / N))) continue; const ee = Math.min(c, nb) * 2 + (Math.abs(nb - c) === N ? 1 : 0); opts.push(nb); w.push(S.flow[ee] + 1); }
        if (!opts.length || a.life <= 0) { spawnAgent(S, a); continue; }
        let r = Math.random() * w.reduce((x, y) => x + y, 0), k = 0; while (r > w[k] && k < w.length - 1) { r -= w[k]; k++; }
        a.from = c; a.to = opts[k]; a.t -= 1;
      }
      const [fx, fy] = xy(a.from), [tx, ty] = xy(a.to), dx = tx - fx, dy = ty - fy;
      const px = fx + 0.5 + dx * a.t - dy * 0.17, pz = fy + 0.5 + dy * a.t + dx * 0.17;
      Q.setFromAxisAngle(UP, Math.atan2(dx, dy)); V.set(px, S.terrain[a.from] === WATER ? 0.09 : 0.035, pz); SC.set(1, 1, 1); M4.compose(V, Q, SC);
      cars.setMatrixAt(n, M4); cars.setColorAt(n, C.set(a.col)); n++;
    }
    cars.count = n; cars.instanceMatrix.needsUpdate = true; if (cars.instanceColor) cars.instanceColor.needsUpdate = true;
  }
  // trains and buses run along their lines
  const runs = new Map();
  function stepTransit(S, dt, simSpeed) {
    let nb = 0, nt = 0, nm = 0;
    const seen = new Set();
    for (const L of S.lines) {
      seen.add(L.id);
      const len = L.path.length - 1; if (len < 1) continue;
      let R = runs.get(L.id);
      const count = Math.max(1, Math.min(L.mode === 'bus' ? 6 : 5, Math.round(len / (L.mode === 'bus' ? 10 : 14))));
      if (!R || R.count !== count || R.len !== len) { R = { count, len, veh: Array.from({ length: count }, (_, k) => ({ s: (k / count) * (L.mode === 'bus' ? len : len * 2), wait: 0 })) }; runs.set(L.id, R); }
      if (L.mode === 'metro') continue;
      const speed = (L.mode === 'bus' ? 1.1 : L.mode === 'mono' ? 2.2 : 2.0) * (simSpeed ? 1 : 0.1);
      for (const v of R.veh) {
        if (v.wait > 0) v.wait -= dt; else {
          const prev = v.s; v.s += dt * speed;
          const loopLen = L.mode === 'bus' ? len : len * 2;
          if (v.s >= loopLen) v.s -= loopLen;
          // pause at stops
          for (const sa of L.stopAt) { const fwd = L.mode === 'bus' ? sa : sa; if ((prev < fwd && v.s >= fwd) || (L.mode !== 'bus' && prev < loopLen - fwd && v.s >= loopLen - fwd)) { v.wait = 0.8; break; } }
        }
        const loopLen = L.mode === 'bus' ? len : len * 2;
        let s = v.s % loopLen, dir = 1; if (L.mode !== 'bus' && s > len) { s = loopLen - s; dir = -1; }
        const k = Math.min(len - 1, Math.floor(s)), f = s - k, [ax, ay] = xy(L.path[k]), [bx, by] = xy(L.path[k + 1]);
        const dx = (bx - ax) * dir, dy = (by - ay) * dir;
        const cars2 = L.mode === 'bus' ? 1 : 3;
        for (let c = 0; c < cars2; c++) {
          const back = c * (L.mode === 'mono' ? 0.74 : 0.64);
          let ss = s - dir * back; ss = clamp(ss, 0, len - 0.001);
          const kk = Math.floor(ss), ff = ss - kk, [px0, py0] = xy(L.path[kk]), [px1, py1] = xy(L.path[Math.min(len, kk + 1)]);
          const px = px0 + (px1 - px0) * ff + 0.5, pz = py0 + (py1 - py0) * ff + 0.5;
          const sdx = px1 - px0, sdy = py1 - py0;
          Q.setFromAxisAngle(UP, Math.atan2(sdx || dx, sdy || dy));
          if (L.mode === 'bus') { V.set(px - (sdy || dy) * 0.17 * dir, 0.035, pz + (sdx || dx) * 0.17 * dir); SC.set(1, 1, 1); M4.compose(V, Q, SC); if (nb < buses.instanceMatrix.count) { buses.setMatrixAt(nb, M4); buses.setColorAt(nb, C.set(L.color)); nb++; } }
          else if (L.mode === 'mono') { V.set(px, 1.52, pz); SC.set(1, 1, 1); M4.compose(V, Q, SC); if (nm < monos.instanceMatrix.count) { monos.setMatrixAt(nm, M4); monos.setColorAt(nm, C.set(L.color)); nm++; } }
          else { V.set(px, 0.05, pz); SC.set(1, 1, 1); M4.compose(V, Q, SC); if (nt < trains.instanceMatrix.count) { trains.setMatrixAt(nt, M4); trains.setColorAt(nt, C.set(L.color)); nt++; } }
          void f;
        }
      }
    }
    for (const id of [...runs.keys()]) if (!seen.has(id)) runs.delete(id);
    for (const [im, n] of [[buses, nb], [trains, nt], [monos, nm]]) { im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
  }
  function stepLights() {
    const tiles2 = poles.userData.tiles || [];
    tiles2.forEach((i, k) => { const ph = Math.floor((clock + (i % 7) * 0.7) / 3) % 3; lamps.setColorAt(k, C.set(ph === 0 ? 0x5bea6a : ph === 1 ? 0xf5c542 : 0xf0503c)); });
    if (lamps.instanceColor) lamps.instanceColor.needsUpdate = true;
  }

  return {
    renderer, scene, camera, view, post, sun, overlay, tiles,
    resize, placeCamera, pick,
    toScreen(i) { const [x, y] = xy(i); V.set(x + 0.5, 0, y + 0.5).project(camera); return [(V.x * 0.5 + 0.5) * innerWidth, (1 - (V.y * 0.5 + 0.5)) * innerHeight]; },
    setState(S, flags = {}) {
      S0 = S;
      if (flags.tiles !== false) rebuildTiles(S);
      if (flags.roads !== false) rebuildRoads(S);
      if (flags.tracks !== false) rebuildTracks(S);
      rebuildBuildings(S, !!flags.animate);
      buildCDF(S); applyColors(S);
    },
    refreshFlows(S) { buildCDF(S); applyColors(S); },
    setOverlay(S, m) { overlayMode = m; applyColors(S); lineGroup.children.forEach((l) => { l.visible = m === 'transit'; }); },
    get overlayMode() { return overlayMode; },
    setPreview(list, ok, kind) {
      prevMat.color.set(ok ? (kind === 'bulldoze' ? 0xff9a5a : 0x5fd46a) : 0xf0503c);
      preview.count = Math.min(list.length, 4096);
      for (let k = 0; k < preview.count; k++) { const [x, y] = xy(list[k]); M4.makeTranslation(x + 0.5, 0, y + 0.5); preview.setMatrixAt(k, M4); }
      preview.instanceMatrix.needsUpdate = true;
    },
    setPreviewLine(path, stops, color) {
      for (const c of [...prevLine.children]) { c.geometry.dispose(); c.material.dispose(); c.removeFromParent(); }
      if (!path || path.length < 1) return;
      const pts = path.map((t) => { const [x, z] = xy(t); return new THREE.Vector3(x + 0.5, 0.22, z + 0.5); });
      if (pts.length >= 2) prevLine.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color })));
      for (const t of stops) { const [x, z] = xy(t); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 16), new THREE.MeshBasicMaterial({ color })); m.position.set(x + 0.5, 0.25, z + 0.5); prevLine.add(m); }
    },
    setHover(i, color = 0xffffff) { if (i < 0) { hover.visible = false; return; } const [x, y] = xy(i); hover.position.set(x + 0.5, 0.05, y + 0.5); hover.material.color.set(color); hover.visible = true; },
    frame(dt, S, simSpeed) {
      clock += dt;
      // camera easing
      view.yaw += (view.yawT - view.yaw) * Math.min(1, dt * 8); view.zoom += (view.zoomT - view.zoom) * Math.min(1, dt * 10);
      view.tx += (view.txT - view.tx) * Math.min(1, dt * 12); view.tz += (view.tzT - view.tz) * Math.min(1, dt * 12);
      placeCamera();
      if (S) { animateBuildings(); stepAgents(S, dt, simSpeed); stepTransit(S, dt, simSpeed); stepLights(); }
    },
    render() { renderer.info.reset(); post.render(); },
    counts() { let b = 0; for (const k in bmesh) b += bmesh[k].matte.count; return { buildings: b, cars: cars.count, buses: buses.count, trains: trains.count, monos: monos.count, trees: treeMeshes.reduce((a, m) => a + m.count, 0), caps: { cars: cars.instanceMatrix.count, buses: buses.instanceMatrix.count, trains: trains.instanceMatrix.count } }; },
    dispose() { for (const d of disp) d.dispose && d.dispose(); },
  };
}
