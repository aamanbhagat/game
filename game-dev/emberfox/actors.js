// Emberfox: the fox, the things on the trail, and the sparks. The fox, gates, fallen trunks,
// power-ups and sparks are built here; with models.glb loaded, the embers are Kenney's gold
// coins (platformer-kit) and the logs and boulders are Kenney nature-kit models, a different
// boulder in each world, each scaled to exactly the box the collision test uses.
import * as THREE from 'three';
import { LANE, lerp, clamp, rand, rr, pick, lambert, paint, merge, at, bendable, bakeKit, biomeMix, KIT_SETS } from './world.js';

// ---------------- The fox ----------------
export function createFox() {
  const ORANGE = lambert({ color: '#EE7B2B' }), CREAM = lambert({ color: '#FFF1DC' }), DARK = lambert({ color: '#33231C' }), SCARF = lambert({ color: '#1FA7A0' }), EYE = lambert({ color: '#14100E' });
  const mesh = (geo, mat, parent, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
  const root = new THREE.Group(), rig = new THREE.Group(); root.add(rig);

  // body: chest wider than hips, lying along z (nose toward -z)
  const bodyG = new THREE.CylinderGeometry(0.22, 0.27, 0.92, 8, 1); bodyG.rotateX(Math.PI / 2);
  const body = mesh(bodyG, ORANGE, rig, 0, 0.56, 0);
  mesh(at(new THREE.IcosahedronGeometry(0.21, 1), 0, 0, 0, 0, 0, 0, 1, 1, 1.25), CREAM, body, 0, -0.07, -0.33);
  mesh(at(new THREE.IcosahedronGeometry(0.22, 1), 0, 0, 0, 0, 0, 0, 1, 1, 1.1), ORANGE, body, 0, 0.0, 0.42);

  // head
  const head = new THREE.Group(); head.position.set(0, 0.82, -0.56); rig.add(head);
  mesh(at(new THREE.IcosahedronGeometry(0.25, 1), 0, 0, 0, 0, 0, 0, 1.08, 0.92, 1), ORANGE, head);
  const snoutG = new THREE.ConeGeometry(0.115, 0.3, 6); snoutG.rotateX(-Math.PI / 2);
  mesh(snoutG, CREAM, head, 0, -0.05, -0.27);
  mesh(new THREE.IcosahedronGeometry(0.04, 0), EYE, head, 0, -0.03, -0.42);
  for (const sx of [-1, 1]) {
    const cheek = new THREE.ConeGeometry(0.1, 0.24, 4); cheek.rotateZ(sx * Math.PI / 2.2);
    mesh(cheek, CREAM, head, sx * 0.2, -0.08, -0.03);
    mesh(new THREE.IcosahedronGeometry(0.036, 1), EYE, head, sx * 0.115, 0.045, -0.185);
    const ear = new THREE.Group(); ear.position.set(sx * 0.13, 0.16, 0.03); ear.rotation.z = -sx * 0.18; head.add(ear);
    mesh(at(new THREE.ConeGeometry(0.095, 0.26, 4), 0, 0.13, 0), ORANGE, ear);
    mesh(at(new THREE.ConeGeometry(0.05, 0.13, 4), 0, 0.2, 0), DARK, ear);
    mesh(at(new THREE.ConeGeometry(0.055, 0.17, 4), 0, 0.11, -0.03), CREAM, ear);
    ear.userData.sx = sx; head.userData['ear' + sx] = ear;
  }
  // scarf
  const scarf = mesh(at(new THREE.TorusGeometry(0.19, 0.06, 5, 10), 0, 0, 0, Math.PI / 2.4), SCARF, rig, 0, 0.68, -0.4);
  const flap1 = new THREE.Group(), flap2 = new THREE.Group();
  for (const [f, x, len] of [[flap1, 0.08, 0.34], [flap2, -0.02, 0.26]]) { f.position.set(x + 0.1, 0.02, 0.12); scarf.add(f); mesh(at(new THREE.BoxGeometry(0.09, 0.025, len), 0, 0, len / 2), SCARF, f); }

  // tail: three segments that follow each other
  const tail = [];
  let parent = rig, py = 0.6, pz = 0.5;
  const tg = [[0.1, 0.19, 0.36, ORANGE], [0.19, 0.22, 0.36, ORANGE], [0.22, 0.03, 0.42, CREAM]];
  for (const [r0, r1, len, mat] of tg) {
    const g = new THREE.Group(); g.position.set(0, py, pz); parent.add(g);
    const cg = new THREE.CylinderGeometry(r1, r0, len, 7); cg.rotateX(Math.PI / 2); cg.translate(0, 0, len / 2);
    mesh(cg, mat, g);
    tail.push(g); parent = g; py = 0; pz = len * 0.92;
  }
  // legs: hip pivot, knee pivot, dark socks
  const legs = [];
  for (const [x, z, front] of [[-0.14, -0.3, 1], [0.14, -0.3, 1], [-0.14, 0.34, 0], [0.14, 0.34, 0]]) {
    const hip = new THREE.Group(); hip.position.set(x, 0.46, z); rig.add(hip);
    mesh(at(new THREE.BoxGeometry(0.12, 0.27, 0.14), 0, -0.12, 0), ORANGE, hip);
    const knee = new THREE.Group(); knee.position.set(0, -0.25, 0); hip.add(knee);
    mesh(at(new THREE.BoxGeometry(0.095, 0.23, 0.105), 0, -0.1, 0), DARK, knee);
    mesh(at(new THREE.BoxGeometry(0.1, 0.06, 0.15), 0, -0.2, -0.03), DARK, knee);
    legs.push({ hip, knee, front, side: x < 0 ? 0 : 1 });
  }
  // shield bubble and a soft blob shadow for when real shadows are off
  const bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 2), bendable(new THREE.MeshBasicMaterial({ color: '#7CFFD6', transparent: true, opacity: 0.22, depthWrite: false })));
  bubble.position.set(0, 0.62, -0.05); bubble.visible = false; root.add(bubble);
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16).rotateX(-Math.PI / 2), bendable(new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.22, depthWrite: false })));
  blob.position.y = 0.04; blob.scale.set(1, 1, 1.5); root.add(blob);

  let pose = { slide: 0, air: 0, lean: 0 };
  function update(dt, time, st) {
    // st: phase, y, vy, onGround, sliding, lean(-1..1), dead(sec or -1), shield
    const k = 1 - Math.exp(-dt * 16);
    pose.slide = lerp(pose.slide, st.sliding ? 1 : 0, k);
    pose.air = lerp(pose.air, st.onGround ? 0 : 1, k);
    pose.lean = lerp(pose.lean, st.lean, 1 - Math.exp(-dt * 12));
    const ph = st.phase, run = 1 - pose.air, sl = pose.slide;
    root.position.y = st.y;
    blob.position.y = 0.04 - st.y; blob.material.opacity = 0.22 * clamp(1 - st.y / 3, 0.2, 1);
    bubble.visible = st.shield; if (st.shield) { bubble.rotation.y = time * 0.8; bubble.scale.setScalar(1 + Math.sin(time * 5) * 0.03); }

    if (st.dead >= 0) { // tumble, then rest
      const t = st.dead;
      rig.rotation.x = Math.min(t, 0.55) * 11; rig.rotation.z = Math.min(1, t * 2) * 0.5;
      rig.position.y = Math.max(0, Math.sin(Math.min(t, 0.55) / 0.55 * Math.PI) * 0.7) + 0.1;
      return;
    }
    rig.position.y = Math.abs(Math.sin(ph)) * 0.06 * run - sl * 0.2;
    rig.rotation.x = Math.sin(ph * 2) * 0.035 * run + clamp(st.vy * 0.035, -0.4, 0.4) * pose.air - sl * 0.1;
    rig.rotation.z = -pose.lean * 0.3; rig.rotation.y = -pose.lean * 0.38;
    rig.scale.set(1 + sl * 0.08, 1 - sl * 0.2, 1 + sl * 0.12);
    head.rotation.x = -Math.sin(ph * 2 + 0.6) * 0.05 * run - pose.air * clamp(st.vy * 0.03, -0.3, 0.3) + sl * 0.25;
    head.position.y = 0.82 - sl * 0.12;
    for (const sx of [-1, 1]) head.userData['ear' + sx].rotation.x = -0.1 - pose.air * 0.5 - sl * 0.6 + Math.sin(time * 7 + sx) * 0.04;
    for (const L of legs) {
      const off = (L.front ? 0 : Math.PI * 0.95) + L.side * 0.55;
      const swing = Math.sin(ph + off);
      let hipA = swing * 0.95, kneeA = Math.max(0, Math.cos(ph + off)) * 1.1;
      const airHip = L.front ? -1.0 + clamp(-st.vy * 0.05, -0.3, 0.5) : 0.95, airKnee = L.front ? 0.5 : 0.25;
      hipA = lerp(hipA, airHip, pose.air); kneeA = lerp(kneeA, airKnee, pose.air);
      hipA = lerp(hipA, L.front ? -1.35 : -1.25, sl); kneeA = lerp(kneeA, L.front ? 0.2 : 1.9, sl);
      L.hip.rotation.x = hipA; L.knee.rotation.x = kneeA;
    }
    tail[0].rotation.x = 0.35 + Math.sin(ph) * 0.12 * run + pose.air * clamp(st.vy * 0.05, -0.5, 0.5) - sl * 0.3;
    tail[0].rotation.y = Math.sin(ph * 0.5) * 0.3 + pose.lean * 0.5;
    tail[1].rotation.x = 0.25 + Math.sin(ph - 0.8) * 0.14; tail[1].rotation.y = Math.sin(ph * 0.5 - 0.7) * 0.35 + pose.lean * 0.4;
    tail[2].rotation.x = 0.2 + Math.sin(ph - 1.6) * 0.16; tail[2].rotation.y = Math.sin(ph * 0.5 - 1.4) * 0.35;
    flap1.rotation.x = -0.25 + Math.sin(time * 13) * 0.22; flap1.rotation.y = 0.25 + Math.sin(time * 9) * 0.15 + pose.lean * 0.6;
    flap2.rotation.x = -0.1 + Math.sin(time * 15 + 1) * 0.25; flap2.rotation.y = -0.1 + Math.sin(time * 8 + 2) * 0.15 + pose.lean * 0.6;
  }
  function setShadows(real) { blob.visible = !real; }
  return { root, update, setShadows };
}

// ---------------- Sparks and dust ----------------
export function createParticles(scene) {
  const N = 260, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), dat = new Float32Array(N * 2); // size, alpha
  const P = [];
  for (let i = 0; i < N; i++) P.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, g: 0, size: 1 });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setAttribute('aDat', new THREE.BufferAttribute(dat, 2));
  const u = { uPx: { value: 1 } };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, vertexColors: true,
    vertexShader: 'uniform float uPx; attribute vec2 aDat; varying vec3 vC; varying float vA; void main(){ vC = color; vA = aDat.y; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aDat.x * uPx * (30.0 / max(2.0, -mv.z)); gl_Position = projectionMatrix * mv; }',
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC, smoothstep(0.5, 0.2, d) * vA);
      #include <colorspace_fragment>
    }`,
  }));
  pts.frustumCulled = false; pts.renderOrder = 6; scene.add(pts);
  let cur = 0; const c = new THREE.Color();
  function emit(x, y, z, n, o) {
    for (let k = 0; k < n; k++) {
      const p = P[cur], i = cur; cur = (cur + 1) % N;
      p.life = p.max = rr(o.life * 0.6, o.life); p.size = rr(o.size * 0.6, o.size); p.g = o.g ?? 0;
      p.vx = rr(-1, 1) * o.spread + (o.vx ?? 0); p.vy = rr(0.2, 1) * (o.up ?? o.spread); p.vz = rr(-1, 1) * o.spread + (o.vz ?? 0);
      pos[i * 3] = x + rr(-0.2, 0.2); pos[i * 3 + 1] = y + rr(-0.1, 0.1); pos[i * 3 + 2] = z + rr(-0.2, 0.2);
      c.set(pick(o.colors)); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
  }
  function update(dt, scroll, px) {
    u.uPx.value = px;
    for (let i = 0; i < N; i++) {
      const p = P[i];
      if (p.life <= 0) { dat[i * 2 + 1] = 0; continue; }
      p.life -= dt; p.vy -= p.g * dt;
      pos[i * 3] += p.vx * dt; pos[i * 3 + 1] += p.vy * dt; pos[i * 3 + 2] += (p.vz + scroll) * dt;
      const t = Math.max(0, p.life / p.max);
      dat[i * 2] = p.size * (0.5 + t * 0.5); dat[i * 2 + 1] = t;
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.attributes.aDat.needsUpdate = true;
  }
  return { emit, update };
}

// ---------------- Things on the trail ----------------
export const POWERS = { magnet: { label: 'Magnet', time: 9, color: '#7FB2FF' }, shield: { label: 'Shield', time: 16, color: '#7CFFD6' }, double: { label: 'Double', time: 10, color: '#FFD23F' } };

export function createTrail(world) {
  const { instanced, put, hide } = world;
  // geometry, all built from primitives with baked colours
  const logG = merge([
    paint(at(new THREE.CylinderGeometry(0.38, 0.38, 1.9, 10, 1, true), 0, 0.38, 0, 0, 0, Math.PI / 2), '#5C3A20', '#B07A48'),
    paint(at(new THREE.CircleGeometry(0.36, 9), 0.95, 0.36, 0, 0, Math.PI / 2), '#E3BE93'), paint(at(new THREE.CircleGeometry(0.36, 9), -0.95, 0.36, 0, 0, -Math.PI / 2), '#E3BE93'),
    paint(at(new THREE.CircleGeometry(0.2, 7), 0.953, 0.36, 0, 0, Math.PI / 2), '#C79A6B'), paint(at(new THREE.CircleGeometry(0.2, 7), -0.953, 0.36, 0, 0, -Math.PI / 2), '#C79A6B'),
    paint(at(new THREE.IcosahedronGeometry(0.3, 0), 0.35, 0.62, 0.05, 0, 0, 0, 1.4, 0.35, 0.9), '#5FA845', '#7CC35A'),
    paint(at(new THREE.CylinderGeometry(0.05, 0.07, 0.3, 5), -0.5, 0.78, 0.1, 0, 0, 0.4), '#6B4528'),
  ]);
  const wood = ['#7A5232', '#9A6B43'];
  const gateG = merge([
    paint(at(new THREE.BoxGeometry(0.17, 1.55, 0.17), -1.0, 0.775, 0), ...wood), paint(at(new THREE.BoxGeometry(0.17, 1.55, 0.17), 1.0, 0.775, 0), ...wood),
    paint(at(new THREE.BoxGeometry(2.5, 0.2, 0.3), 0, 1.5, 0), '#8B5E3C', '#A87548'), paint(at(new THREE.BoxGeometry(2.2, 0.36, 0.2), 0, 1.16, 0), '#6E4A2E', '#84593A'),
    ...[-0.78, -0.26, 0.26, 0.78].map((x, i) => paint(at(new THREE.BoxGeometry(0.4, 0.34, 0.04), x, 0.83, 0.02, 0, 0, 0), i % 2 ? '#F2B01E' : '#D9483B', i % 2 ? '#FFD35A' : '#F06A4F')),
    paint(at(new THREE.ConeGeometry(0.16, 0.22, 4), -1.0, 1.66, 0, 0, Math.PI / 4), '#D9483B'), paint(at(new THREE.ConeGeometry(0.16, 0.22, 4), 1.0, 1.66, 0, 0, Math.PI / 4), '#D9483B'),
  ]);
  const rockG = (() => { const g = paint(at(new THREE.IcosahedronGeometry(1, 1), 0, 0.82, 0, 0, 0, 0, 0.98, 1.0, 0.95), '#6F737C', '#B4B8BF');
    const p = g.attributes.position, c = g.attributes.color; // squash the base, moss on top
    for (let i = 0; i < p.count; i++) { if (p.getY(i) < 0.1) p.setY(i, 0); if (p.getY(i) > 1.35) c.setXYZ(i, 0.33, 0.6, 0.27); }
    g.computeVertexNormals(); return g; })();
  const trunkG = merge([
    paint(at(new THREE.CylinderGeometry(0.98, 0.98, 1, 11, 1, true), 0, 0.95, 0, Math.PI / 2), '#5A3A22', '#7B5232'),
    paint(at(new THREE.CircleGeometry(0.98, 11), 0, 0.95, 0.5), '#E3BE93'), paint(at(new THREE.RingGeometry(0.45, 0.6, 11), 0, 0.95, 0.502), '#C79A6B'), paint(at(new THREE.CircleGeometry(0.18, 8), 0, 0.95, 0.503), '#B98857'),
    paint(at(new THREE.CircleGeometry(0.98, 11), 0, 0.95, -0.5, 0, Math.PI), '#D9B288'),
  ]);
  const mossG = paint(at(new THREE.IcosahedronGeometry(0.5, 0), 0, 0, 0, 0, 0, 0, 1.5, 0.3, 1.2), '#4F9A3F', '#74BF58'); mossG.computeVertexNormals();
  const emberG = new THREE.OctahedronGeometry(0.27, 0);

  const K = world.kit;
  // Kenney obstacles are baked to a unit box and scaled to the hit box: a log is 1.9 wide, 0.76 high
  // and 0.9 deep (hit: lane ±1, height 0.74, ±0.45); a boulder 1.9 wide, ~1.85 high, 1.5 deep (±0.75).
  const logs = instanced(K ? bakeKit(K, 'log', { fit: 'box', tint: [0.62, 0.55, 0.5] }) : logG, 48, true), gates = instanced(gateG, 40, true), trunks = instanced(trunkG, 14, true), moss = instanced(mossG, 40, false);
  const rockSet = K ? KIT_SETS.map((set) => { const [key, o] = set.block; return instanced(bakeKit(K, key, { ...(o || {}), fit: 'box' }), 24, true); }) : [instanced(rockG, 48, true)];
  const rocks = rockSet[0];
  const emberMat = K ? lambert({ vertexColors: true, emissive: '#6A3200', emissiveIntensity: 1.5 }) : lambert({ color: '#FFB021', emissive: '#FF7A00', emissiveIntensity: 1.5 });
  const embers = new THREE.InstancedMesh(K ? bakeKit(K, 'coin', { fit: 'max', mid: true }).scale(0.62, 0.62, 0.62) : emberG, emberMat, 150); embers.frustumCulled = false; world.worldGroup.add(embers);
  const pools = new Map([[logs, []], [gates, []], ...rockSet.map((m) => [m, []]), [trunks, []], [moss, []]]);
  for (const [m, free] of pools) for (let i = m.count - 1; i >= 0; i--) free.push(i);
  const haloPos = new Float32Array(150 * 3).fill(-999), haloGeo = new THREE.BufferGeometry(); haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
  const haloU = { uPx: { value: 1 }, uK: { value: 1 } };
  const halos = new THREE.Points(haloGeo, new THREE.ShaderMaterial({ uniforms: haloU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'uniform float uPx; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = uPx * 760.0 / max(3.0, -mv.z); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float uK; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), 1.7) * 0.75 * uK; gl_FragColor = vec4(1.0, 0.55, 0.12, a); }' }));
  halos.frustumCulled = false; halos.renderOrder = 4; world.worldGroup.add(halos);
  const emberFree = []; for (let i = 149; i >= 0; i--) emberFree.push(i);
  const d = new THREE.Object3D();
  const hideEmber = (i) => { d.position.set(0, -999, 0); d.scale.setScalar(0); d.updateMatrix(); embers.setMatrixAt(i, d.matrix); haloPos[i * 3 + 1] = -999; };
  for (let i = 0; i < 150; i++) hideEmber(i);

  // power-up models (one of each; only one is ever on the trail)
  const powerMesh = {};
  const pm = (hex) => lambert({ color: hex, emissive: hex, emissiveIntensity: 0.55 });
  { const g = new THREE.Group(); // magnet: a horseshoe
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.11, 6, 10, Math.PI), pm('#5E8BFF')); g.add(arc);
    for (const sx of [-1, 1]) { const tip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.22), pm('#FFFFFF')); tip.position.set(sx * 0.3, -0.1, 0); g.add(tip); }
    powerMesh.magnet = g; }
  { const g = new THREE.Group(); // shield: a gem inside a ring
    g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), pm('#3EE6B5')), new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 5, 14), pm('#B8FFE9')));
    powerMesh.shield = g; }
  { const g = new THREE.Group(); // double: a star
    for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.42, 4), pm('#FFC929')); const a = (i / 5) * Math.PI * 2; sp.position.set(Math.sin(a) * 0.24, Math.cos(a) * 0.24, 0); sp.rotation.z = -a; g.add(sp); }
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 5).rotateX(Math.PI / 2), pm('#FFE27A')));
    powerMesh.double = g; }
  for (const k in powerMesh) { powerMesh[k].visible = false; powerMesh[k].traverse((o) => { o.castShadow = true; }); world.worldGroup.add(powerMesh[k]); }

  let obs = [], ems = [], power = null, nextS = 0, nextPower = 0, lastTrunkEnd = 0;
  const laneX = (l) => (l - 1) * LANE;
  function alloc(m) { const f = pools.get(m); return f.length ? f.pop() : -1; }
  function addObs(type, lane, s, len = 0) {
    const o = { type, lane, s0: s - 0.45, s1: s + 0.45, y0: 0, y1: 3, parts: [] };
    const x = laneX(lane);
    if (type === 'log') { const i = alloc(logs); if (i < 0) return; if (K) put(logs, i, x, -0.02, s, 1.9, 0.78, 0.9, rr(-0.04, 0.04) + (rand() < 0.5 ? Math.PI : 0)); else put(logs, i, x, 0, s, 1, 1, 1, rr(-0.06, 0.06)); o.parts.push([logs, i]); o.y1 = 0.74; }
    else if (type === 'gate') { const i = alloc(gates); if (i < 0) return; put(gates, i, x, 0, s, 1, 1, 1); o.parts.push([gates, i]); o.y0 = 0.64; o.s0 = s - 0.3; o.s1 = s + 0.3; }
    else if (type === 'rock') {
      if (K) { const [bi, bj, t] = biomeMix(s), m = rockSet[rand() < t ? bj : bi], i = alloc(m); if (i < 0) return; put(m, i, x, -0.05, s, rr(1.8, 1.95), rr(1.75, 2.0), 1.5, rr(-0.08, 0.08) + (rand() < 0.5 ? Math.PI : 0)); o.parts.push([m, i]); }
      else { const i = alloc(rocks); if (i < 0) return; const k = rr(0.92, 1.08); put(rocks, i, x, 0, s, k, rr(0.95, 1.2), k, rand() * 6); o.parts.push([rocks, i]); }
      o.s0 = s - 0.75; o.s1 = s + 0.75; }
    else if (type === 'trunk') { const i = alloc(trunks); if (i < 0) return; put(trunks, i, x, 0, s + len / 2, 1, 1, len); o.parts.push([trunks, i]); o.s0 = s - 0.1; o.s1 = s + len + 0.1;
      for (let k = 0, n = Math.floor(len / 4); k < n; k++) { const j = alloc(moss); if (j >= 0) { put(moss, j, x + rr(-0.3, 0.3), 1.86, s + rr(1, len - 1), rr(0.7, 1.2), 1, rr(0.7, 1.3), rand() * 6); o.parts.push([moss, j]); } } }
    obs.push(o); return o;
  }
  function addEmber(lane, s, y) { const i = emberFree.pop(); if (i === undefined) return; ems.push({ i, x: laneX(lane), s, y, got: false, pull: false }); }
  function emberLine(lane, s, n, y = 0.75, gap = 1.7) { for (let k = 0; k < n; k++) addEmber(lane, s + k * gap, y); }
  function emberArc(lane, s, speed) { const span = Math.max(4.5, speed * 0.56); for (let k = 0; k < 6; k++) { const t = k / 5; addEmber(lane, s - span / 2 + t * span, 0.75 + Math.sin(t * Math.PI) * 1.25); } }

  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function row(s, speed, diff) {
    const lanes = shuffle([0, 1, 2]);
    const r = rand();
    const inTrunk = s < lastTrunkEnd + 4;
    let freeLane = lanes[0];
    if (!inTrunk && diff > 0.12 && r < 0.14 + diff * 0.08) { // a long fallen trunk fills one or two lanes
      const len = rr(9, 15) + speed * 0.25, two = diff > 0.45 && rand() < 0.4;
      addObs('trunk', lanes[1], s, len); if (two) addObs('trunk', lanes[2], s, len);
      lastTrunkEnd = s + len;
      emberLine(lanes[0], s + 1, Math.floor(len / 1.7));
      if (!two && rand() < 0.6) { const mid = s + len * rr(0.35, 0.65); addObs(rand() < 0.5 ? 'log' : 'gate', lanes[2], mid); }
      return len;
    }
    if (inTrunk) { // beside a trunk only things you can pass in-lane
      if (rand() < 0.5) return 0;
    }
    const kind = r < 0.3 ? 'rocks' : r < 0.52 ? 'logs' : r < 0.72 ? 'gates' : 'mix';
    if (kind === 'rocks' && !inTrunk) {
      const n = diff > 0.3 && rand() < 0.45 + diff * 0.3 ? 2 : 1;
      for (let k = 0; k < n; k++) addObs('rock', lanes[1 + k], s);
      if (rand() < 0.75) emberLine(lanes[0], s - 3.4, 5);
      if (n === 1 && diff > 0.5 && rand() < 0.5) addObs(rand() < 0.5 ? 'log' : 'gate', lanes[2], s);
    } else if (kind === 'logs' || (kind === 'rocks' && inTrunk)) {
      const n = 1 + Math.floor(rand() * (diff > 0.2 ? 3 : 2));
      for (let k = 0; k < n; k++) addObs('log', lanes[k], s);
      if (rand() < 0.7) emberArc(lanes[0], s, speed); else if (n < 3) emberLine(lanes[2], s - 3.4, 5);
    } else if (kind === 'gates') {
      const n = 1 + Math.floor(rand() * (diff > 0.2 ? 3 : 2));
      for (let k = 0; k < n; k++) addObs('gate', lanes[k], s);
      if (rand() < 0.7) emberLine(lanes[0], s - 3.4, 5, 0.42); else if (n < 3) emberLine(lanes[2], s - 3.4, 5);
    } else {
      const opts = inTrunk ? ['log', 'gate', 'none'] : ['rock', 'log', 'gate', 'none'];
      let passable = false;
      for (const l of lanes) { let t = pick(opts); if (l === lanes[2] && !passable && t === 'rock') t = 'log'; if (t !== 'rock') passable = true; if (t !== 'none') addObs(t, l, s); else { freeLane = l; if (rand() < 0.6) emberLine(l, s - 3.4, 5); } }
    }
    if (s > nextPower && !power) { // a power-up floats in a lane that is not blocked by a rock here
      const blocked = new Set(obs.filter((o) => o.s1 > s - 2 && o.s0 < s + 8 && (o.type === 'rock' || o.type === 'trunk')).map((o) => o.lane));
      const ok = [0, 1, 2].filter((l) => !blocked.has(l));
      if (ok.length) { const type = pick(Object.keys(POWERS)); power = { type, lane: pick(ok), s: s + 5.5, y: 1.0 }; const m = powerMesh[type]; m.visible = true; m.position.set(laneX(power.lane), 1.0, -(power.s - world.base)); nextPower = s + rr(380, 560); }
    }
    return 0;
  }

  function reset(dist) {
    for (const o of obs) for (const [m, i] of o.parts) { hide(m, i); pools.get(m).push(i); }
    for (const e of ems) { hideEmber(e.i); emberFree.push(e.i); }
    embers.instanceMatrix.needsUpdate = true;
    obs = []; ems = []; nextS = dist + 46; nextPower = dist + 260; lastTrunkEnd = 0;
    if (power) { powerMesh[power.type].visible = false; power = null; }
  }

  function update(dist, speed, time, dt, player, magnet) {
    const diff = clamp((dist - 60) / 2600, 0, 1);
    while (nextS < dist + 175) {
      const extra = row(nextS, speed, diff);
      nextS += extra + Math.max(11, speed * lerp(0.98, 0.7, diff)) + rr(0, 5);
    }
    for (let k = obs.length - 1; k >= 0; k--) if (obs[k].s1 < dist - 12) { for (const [m, i] of obs[k].parts) { hide(m, i); pools.get(m).push(i); } obs.splice(k, 1); }
    let got = 0;
    for (let k = ems.length - 1; k >= 0; k--) {
      const e = ems[k], ds = e.s - dist;
      if (ds < -8 || e.got) { hideEmber(e.i); emberFree.push(e.i); ems.splice(k, 1); continue; }
      if (ds > 130) continue;
      if (magnet && ds < 15 && ds > -2) e.pull = true;
      if (e.pull) { const a = 1 - Math.exp(-dt * 9); e.x = lerp(e.x, player.x, a); e.y = lerp(e.y, player.y + 0.6, a); e.s = lerp(e.s, dist + 0.2, a * 0.8); }
      if (Math.abs(e.s - dist) < 1.0 && Math.abs(e.x - player.x) < 0.95 && Math.abs(e.y - (player.y + 0.55)) < 1.15) { e.got = true; got++; player.gotAt = [e.x, e.y]; }
      d.position.set(e.x, e.y + Math.sin(time * 3 + e.s) * 0.08, -(e.s - world.base)); d.rotation.set(0, time * 3.2 + e.s, 0); d.scale.setScalar(1); d.updateMatrix(); embers.setMatrixAt(e.i, d.matrix);
      haloPos[e.i * 3] = d.position.x; haloPos[e.i * 3 + 1] = d.position.y; haloPos[e.i * 3 + 2] = d.position.z;
    }
    embers.instanceMatrix.needsUpdate = true; haloGeo.attributes.position.needsUpdate = true;
    let gotPower = null;
    if (power) {
      const m = powerMesh[power.type]; m.position.z = -(power.s - world.base); m.position.y = power.y + Math.sin(time * 2.5) * 0.12; m.rotation.y = time * 2.2;
      if (Math.abs(power.s - dist) < 1.1 && Math.abs(laneX(power.lane) - player.x) < 1.0 && player.y < 1.9) { gotPower = power.type; m.visible = false; power = null; }
      else if (power.s < dist - 8) { m.visible = false; power = null; }
    }
    return { got, gotPower };
  }

  /** The obstacle the fox is touching right now, if any. */
  function hit(dist, player) {
    const top = player.y + (player.sliding ? 0.5 : 1.0);
    for (const o of obs) {
      if (o.s0 > dist + 0.55 || o.s1 < dist - 0.5) continue;
      if (Math.abs(laneX(o.lane) - player.x) > 1.0) continue;
      if (player.y < o.y1 - 0.06 && top > o.y0 + 0.06) return o;
    }
    return null;
  }
  function remove(o) { for (const [m, i] of o.parts) { hide(m, i); pools.get(m).push(i); } obs.splice(obs.indexOf(o), 1); }
  /** What is ahead in each lane, for the test bot. */
  const ahead = (dist, range) => obs.filter((o) => o.s1 > dist - 0.4 && o.s0 < dist + range);
  return { reset, update, hit, remove, ahead, emberMat, haloU, get count() { return obs.length; } };
}
