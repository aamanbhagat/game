// Cube debris (one pooled InstancedMesh with physics-lite tumbling, bouncing
// and shrinking), shockwave rings and water splashes.
import * as THREE from 'three';
import { fxr as R } from './util.js';

export function createFx(scene) {
  const MAX = 1600;
  let limit = 1200;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshLambertMaterial();
  const mesh = new THREE.InstancedMesh(geo, mat, MAX);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
  mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0; mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true;
  scene.add(mesh);
  const F = 14; // floats per particle: px py pz vx vy vz rx ry rz wx wy wz size life
  const d = new Float32Array(MAX * F), maxLife = new Float32Array(MAX), kind = new Uint8Array(MAX);
  let n = 0, cursor = 0;
  const col = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), SC = new THREE.Vector3();

  function spawn(x, y, z, vx, vy, vz, size, life, hex, k = 0) {
    let i;
    if (n < limit) i = n++;
    else { i = cursor; cursor = (cursor + 1) % n; }
    const o = i * F;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = vx; d[o + 4] = vy; d[o + 5] = vz;
    d[o + 6] = R() * 6; d[o + 7] = R() * 6; d[o + 8] = R() * 6; d[o + 9] = (R() - 0.5) * 14; d[o + 10] = (R() - 0.5) * 14; d[o + 11] = (R() - 0.5) * 14;
    d[o + 12] = size; d[o + 13] = life; maxLife[i] = life; kind[i] = k;
    col.setHex(hex); const j = 1 + (R() - 0.5) * 0.16; mesh.instanceColor.setXYZ(i, col.r * j, col.g * j, col.b * j);
  }
  function kill(i) {
    const last = n - 1;
    if (i !== last) { d.copyWithin(i * F, last * F, last * F + F); maxLife[i] = maxLife[last]; kind[i] = kind[last]; mesh.instanceColor.setXYZ(i, mesh.instanceColor.getX(last), mesh.instanceColor.getY(last), mesh.instanceColor.getZ(last)); }
    n--; if (cursor >= n) cursor = 0;
  }
  /** Burst of debris cubes from a box (cx,cz) with half extents hx,hz and height h. */
  function burst(cx, cz, hx, hz, h, palette, count, size, power = 1, dir) {
    count = Math.max(2, Math.round(count * (limit / 1200)));
    for (let k = 0; k < count; k++) {
      const x = cx + (R() * 2 - 1) * hx, z = cz + (R() * 2 - 1) * hz, y = R() * h;
      let vx = (x - cx) * 1.6 + (R() - 0.5) * 3, vz = (z - cz) * 1.6 + (R() - 0.5) * 3;
      if (dir) { vx += dir.x * 4; vz += dir.z * 4; }
      const s = size * (0.6 + R() * 0.8);
      spawn(x, y + s / 2, z, vx * power, (3 + R() * 5 + h * 0.6) * power, vz * power, s, 1.6 + R() * 1.4, palette[(R() * palette.length) | 0]);
    }
  }
  function dust(x, z, rad, count, hex = 0xf3ead8, size = 0.4) {
    count = Math.max(2, Math.round(count * (limit / 1200)));
    for (let k = 0; k < count; k++) { const a = R() * Math.PI * 2, r = rad * (0.3 + R() * 0.7); spawn(x + Math.cos(a) * r, 0.2, z + Math.sin(a) * r, Math.cos(a) * 2 * rad, 0.6 + R(), Math.sin(a) * 2 * rad, size * (0.6 + R() * 0.8), 0.6 + R() * 0.5, hex, 1); }
  }
  function splash(x, y, z, rad, count, power = 1) {
    count = Math.max(3, Math.round(count * (limit / 1200)));
    for (let k = 0; k < count; k++) { const a = R() * Math.PI * 2, r = rad * R(); spawn(x + Math.cos(a) * r, y + 0.2, z + Math.sin(a) * r, Math.cos(a) * 2.5 * power, (4 + R() * 5) * power, Math.sin(a) * 2.5 * power, 0.14 + R() * 0.2 * power, 0.7 + R() * 0.5, R() < 0.35 ? 0xffffff : R() < 0.5 ? 0x9fe6f5 : 0x4fb8e6, 2); }
  }
  function jet(x, y, z, tx, ty, tz) {
    const dx = tx - x, dy = ty - y, dz = tz - z, L = Math.hypot(dx, dy, dz) || 1, sp = 14;
    for (let k = 0; k < 3; k++) spawn(x, y, z, (dx / L) * sp + (R() - 0.5), (dy / L) * sp + 3 + R(), (dz / L) * sp + (R() - 0.5), 0.12 + R() * 0.08, 0.5, R() < 0.5 ? 0xbff0ff : 0x4fb8ff, 2);
  }

  // shockwave rings
  const rings = [];
  const ringGeo = new THREE.RingGeometry(0.82, 1, 48, 1); ringGeo.rotateX(-Math.PI / 2);
  function ring(x, z, radius, hex = 0xffffff, life = 0.55, y = 0.12) {
    let r = rings.find((q) => q.t >= q.life);
    if (!r) { if (rings.length > 8) r = rings[0]; else { r = { mesh: new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })) }; scene.add(r.mesh); rings.push(r); } }
    r.mesh.visible = true; r.mesh.position.set(x, y, z); r.mesh.material.color.setHex(hex); r.t = 0; r.life = life; r.R = radius;
  }

  function update(dt) {
    const g = 22;
    for (let i = n - 1; i >= 0; i--) {
      const o = i * F;
      d[o + 13] -= dt;
      if (d[o + 13] <= 0) { kill(i); continue; }
      const k = kind[i], s = d[o + 12];
      if (k === 1) { d[o + 3] *= 1 - dt * 3; d[o + 5] *= 1 - dt * 3; d[o + 4] += dt * 1.5; }
      else d[o + 4] -= g * dt;
      d[o] += d[o + 3] * dt; d[o + 1] += d[o + 4] * dt; d[o + 2] += d[o + 5] * dt;
      const floor = s * 0.5;
      if (k !== 1 && d[o + 1] < floor) {
        if (k === 2) { d[o + 13] = Math.min(d[o + 13], 0.12); d[o + 1] = floor; }
        d[o + 1] = floor;
        if (d[o + 4] < -1.5) { d[o + 4] *= -0.32; d[o + 3] *= 0.6; d[o + 5] *= 0.6; d[o + 9] *= 0.5; d[o + 11] *= 0.5; }
        else { d[o + 4] = 0; d[o + 3] *= 1 - dt * 6; d[o + 5] *= 1 - dt * 6; d[o + 9] *= 1 - dt * 8; d[o + 10] *= 1 - dt * 8; d[o + 11] *= 1 - dt * 8; }
      }
      d[o + 6] += d[o + 9] * dt; d[o + 7] += d[o + 10] * dt; d[o + 8] += d[o + 11] * dt;
    }
    for (const r of rings) if (r.t < r.life) {
      r.t += dt; const k = Math.min(1, r.t / r.life), e = 1 - (1 - k) * (1 - k);
      r.mesh.scale.setScalar(Math.max(0.01, r.R * e)); r.mesh.material.opacity = (1 - k) * 0.85;
      if (r.t >= r.life) r.mesh.visible = false;
    }
  }
  /** Write instance matrices (only needed when drawing). */
  function sync() {
    const a = mesh.instanceMatrix.array;
    for (let i = 0; i < n; i++) {
      const o = i * F, life = d[o + 13], ml = maxLife[i], k = kind[i];
      const fade = k === 1 ? Math.min(1, life / ml * 1.6) : Math.min(1, life / 0.45);
      const s = d[o + 12] * fade;
      E.set(d[o + 6], d[o + 7], d[o + 8]); Q.setFromEuler(E); P.set(d[o], d[o + 1], d[o + 2]); SC.set(s, s, s);
      M.compose(P, Q, SC); M.toArray(a, i * 16);
    }
    mesh.count = n; mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
  }
  return {
    burst, dust, splash, jet, ring, update, sync,
    get count() { return n; }, get limit() { return limit; }, set limit(v) { limit = Math.max(50, Math.min(MAX, v)); if (n > limit) n = limit; },
    clear() { n = 0; cursor = 0; for (const r of rings) { r.t = r.life = 1; r.mesh.visible = false; } }, mesh,
  };
}
