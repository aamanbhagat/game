// Pooled effects: soft particles (tyre smoke, dust, stones, snow powder,
// water and mud splashes, rain spray) and skid marks laid as a ring buffer of quads.
import * as THREE from 'three';
import { S_TARMAC, S_GRAVEL, S_SNOW, S_MUD, S_WATER, S_GRASS, S_ICE } from './stages.js';

const PVS = `attribute float size; attribute vec4 rgba; uniform float uScale; varying vec4 vC;
#include <fog_pars_vertex>
void main(){ vC = rgba; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(uScale * size / -mvPosition.z, 420.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`;
const PFS = `uniform vec3 uLight; varying vec4 vC;
#include <fog_pars_fragment>
void main(){ vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; float a = vC.a * (1.0 - d) * (1.0 - d * 0.3);
  gl_FragColor = vec4(vC.rgb * uLight, a);
#include <fog_fragment>
#include <colorspace_fragment>
}`;

export function createFx(scene) {
  const MAX = 1600;
  const pos = new Float32Array(MAX * 3), size = new Float32Array(MAX), rgba = new Float32Array(MAX * 4);
  const vel = new Float32Array(MAX * 3), life = new Float32Array(MAX), max = new Float32Array(MAX), grow = new Float32Array(MAX), grav = new Float32Array(MAX), drag = new Float32Array(MAX), a0 = new Float32Array(MAX), s0 = new Float32Array(MAX);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('size', new THREE.BufferAttribute(size, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('rgba', new THREE.BufferAttribute(rgba, 4).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uScale: { value: 400 }, uLight: { value: new THREE.Color(1, 1, 1) } }]),
    vertexShader: PVS, fragmentShader: PFS, transparent: true, depthWrite: false, fog: true,
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 5; scene.add(pts);
  let head = 0, alive = 0, limit = MAX;
  const col = new THREE.Color();
  function emit(x, y, z, vx, vy, vz, sz, gr, lf, hex, alpha, g = 0, dr = 1) {
    let i = head; head = (head + 1) % limit;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    vel[i * 3] = vx; vel[i * 3 + 1] = vy; vel[i * 3 + 2] = vz;
    col.set(hex); rgba[i * 4] = col.r; rgba[i * 4 + 1] = col.g; rgba[i * 4 + 2] = col.b; rgba[i * 4 + 3] = alpha;
    size[i] = sz; s0[i] = sz; grow[i] = gr; life[i] = lf; max[i] = lf; grav[i] = g; drag[i] = dr; a0[i] = alpha;
  }
  function update(dt) {
    alive = 0;
    for (let i = 0; i < limit; i++) {
      if (life[i] <= 0) { if (rgba[i * 4 + 3] !== 0) { rgba[i * 4 + 3] = 0; size[i] = 0; } continue; }
      alive++;
      life[i] -= dt;
      const k = Math.exp(-drag[i] * dt);
      vel[i * 3] *= k; vel[i * 3 + 1] = vel[i * 3 + 1] * k - grav[i] * dt; vel[i * 3 + 2] *= k;
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      const t = 1 - life[i] / max[i];
      size[i] = s0[i] + grow[i] * t;
      rgba[i * 4 + 3] = life[i] > 0 ? a0[i] * Math.min(1, t * 8) * (1 - t) : 0;
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.size.needsUpdate = true; geo.attributes.rgba.needsUpdate = true;
  }
  const R = Math.random;
  // one wheel's worth of effects for this frame
  function wheel(w, carV, surf, slide, speed, dt, wetLook, q = 1) {
    const x = w.cx, y = w.cy + 0.05, z = w.cz;
    const vx = carV[0], vz = carV[2];
    const rate = (n) => { let c = n * dt * q; let k = Math.floor(c); if (R() < c - k) k++; return k; };
    if (surf === S_TARMAC) {
      if (slide > 2.5) for (let k = rate(Math.min(60, slide * 4)); k > 0; k--) emit(x + (R() - 0.5) * 0.3, y + 0.1, z + (R() - 0.5) * 0.3, vx * 0.15 + (R() - 0.5), 0.6 + R() * 0.8, vz * 0.15 + (R() - 0.5), 0.9, 5.5, 1.6 + R(), 0xe6e6e6, 0.34, -0.4, 1.4);
      if (wetLook && speed > 12) for (let k = rate(speed * 0.9); k > 0; k--) emit(x, y, z, vx * 0.5 + (R() - 0.5) * 2, 0.8 + R() * 1.5, vz * 0.5 + (R() - 0.5) * 2, 0.5, 2.5, 0.5 + R() * 0.3, 0xdfe6ee, 0.22, 2, 2);
    } else if (surf === S_GRAVEL || surf === S_GRASS) {
      const dust = surf === S_GRAVEL ? 0xc7b08c : 0x9a8f6a;
      if (speed > 4) for (let k = rate(speed * 0.7 + slide * 5); k > 0; k--) emit(x + (R() - 0.5) * 0.4, y + 0.15, z + (R() - 0.5) * 0.4, vx * 0.25 + (R() - 0.5) * 1.5, 0.4 + R() * 1.2, vz * 0.25 + (R() - 0.5) * 1.5, 1.2, 6 + R() * 3, 1.8 + R() * 1.4, dust, 0.26, -0.15, 1.1);
      if (slide > 2) for (let k = rate(slide * 7); k > 0; k--) emit(x, y + 0.05, z, -vx * 0.15 + (R() - 0.5) * 4, 1.5 + R() * 3, -vz * 0.15 + (R() - 0.5) * 4, 0.09, 0, 0.7, R() < 0.5 ? 0x5a4e3e : 0x8a7a62, 0.95, 9.8, 0.3);
    } else if (surf === S_SNOW || surf === S_ICE) {
      if (speed > 4 || slide > 1.5) for (let k = rate(speed * 0.6 + slide * 8); k > 0; k--) emit(x + (R() - 0.5) * 0.4, y + 0.1, z + (R() - 0.5) * 0.4, vx * 0.3 + (R() - 0.5) * 3, 0.8 + R() * 2.2, vz * 0.3 + (R() - 0.5) * 3, 0.7, 3.5 + R() * 2, 1 + R() * 0.8, 0xffffff, 0.5, 1.2, 1.6);
      if (slide > 3) for (let k = rate(slide * 4); k > 0; k--) emit(x, y, z, (R() - 0.5) * 3, 2 + R() * 2, (R() - 0.5) * 3, 0.16, 0, 0.6, 0xf4f8ff, 0.9, 9.8, 0.4);
    } else if (surf === S_MUD) {
      if (speed > 3) for (let k = rate(speed * 1.2 + slide * 6); k > 0; k--) emit(x, y, z, vx * 0.3 + (R() - 0.5) * 3, 1 + R() * 3, vz * 0.3 + (R() - 0.5) * 3, 0.14, 0.1, 0.8, R() < 0.5 ? 0x3f2f20 : 0x5a4430, 0.95, 9.8, 0.4);
    } else if (surf === S_WATER) {
      if (speed > 2) for (let k = rate(speed * 3); k > 0; k--) emit(x + (R() - 0.5) * 0.4, y, z + (R() - 0.5) * 0.4, vx * 0.4 + (R() - 0.5) * 4, 2 + R() * 3 + speed * 0.1, vz * 0.4 + (R() - 0.5) * 4, 0.35, 1.5, 0.9 + R() * 0.4, 0xe8f2ff, 0.55, 9.8, 0.5);
    }
  }
  function burst(x, y, z, n, hex, spd, sz, g = 9.8) { for (let k = 0; k < n; k++) emit(x, y, z, (R() - 0.5) * spd, R() * spd * 0.8, (R() - 0.5) * spd, sz, sz * 2, 0.6 + R() * 0.6, hex, 0.7, g, 0.8); }
  function clear() { life.fill(0); for (let i = 0; i < MAX; i++) { rgba[i * 4 + 3] = 0; size[i] = 0; } head = 0; geo.attributes.rgba.needsUpdate = true; }
  return {
    emit, update, wheel, burst, clear, pts, mat,
    setLimit(n) { limit = Math.max(100, Math.min(MAX, n)); if (head >= limit) head = 0; for (let i = limit; i < MAX; i++) { life[i] = 0; rgba[i * 4 + 3] = 0; size[i] = 0; } },
    setScale(h) { mat.uniforms.uScale.value = h; },
    setLight(k, tint) { mat.uniforms.uLight.value.set(tint || 0xffffff).multiplyScalar(k); },
    get alive() { return alive; },
  };
}

// ---------------- skid marks ----------------
export function createSkids(scene) {
  const MAX = 1800;
  const pos = new Float32Array(MAX * 4 * 3), col = new Float32Array(MAX * 4 * 4), idx = new Uint16Array(MAX * 6);
  for (let i = 0; i < MAX; i++) { const a = i * 4; idx.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], i * 6); }
  const geo = new THREE.BufferGeometry();
  const pa = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage), ca = new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', pa); geo.setAttribute('color', ca); geo.setIndex(new THREE.BufferAttribute(idx, 1));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 2; scene.add(mesh);
  let head = 0, count = 0, lo = Infinity, hi = -1;
  const last = [null, null, null, null];
  const c = new THREE.Color();
  const SURF_COL = { [S_TARMAC]: [0x111114, 0.6], [S_GRAVEL]: [0x4d4232, 0.42], [S_SNOW]: [0x8a9ab0, 0.45], [S_MUD]: [0x2e2216, 0.6], [S_GRASS]: [0x3a3020, 0.4], [S_ICE]: [0xb6c8dc, 0.35] };
  function add(k, w, strength, surf) {
    const sc = SURF_COL[surf];
    if (!sc || !w.contact || strength <= 0) { last[k] = null; return; }
    const x = w.cx, y = w.cy + 0.02, z = w.cz;
    const L = last[k];
    if (!L) { last[k] = { x, y, z }; return; }
    const dx = x - L.x, dz = z - L.z, d = Math.hypot(dx, dz);
    if (d < 0.35) return;
    if (d > 3) { last[k] = { x, y, z }; return; }
    const rx = -dz / d * 0.12, rz = dx / d * 0.12, i = head; head = (head + 1) % MAX; count = Math.min(MAX, count + 1);
    const p = i * 12;
    pos.set([L.x - rx, L.y, L.z - rz, L.x + rx, L.y, L.z + rz, x - rx, y, z - rz, x + rx, y, z + rz], p);
    c.set(sc[0]); const a = Math.min(1, strength) * sc[1];
    for (let v = 0; v < 4; v++) col.set([c.r, c.g, c.b, v < 2 ? (L.a ?? a) : a], i * 16 + v * 4);
    last[k] = { x, y, z, a };
    lo = Math.min(lo, i); hi = Math.max(hi, i);
  }
  return {
    add, mesh,
    break(k) { last[k] = null; },
    flush() {
      if (hi < 0) return;
      pa.clearUpdateRanges(); ca.clearUpdateRanges();
      pa.addUpdateRange(lo * 12, (hi - lo + 1) * 12); ca.addUpdateRange(lo * 16, (hi - lo + 1) * 16);
      pa.needsUpdate = true; ca.needsUpdate = true; lo = Infinity; hi = -1;
    },
    clear() { pos.fill(0); col.fill(0); head = 0; count = 0; last.fill(null); pa.clearUpdateRanges(); ca.clearUpdateRanges(); pa.needsUpdate = true; ca.needsUpdate = true; },
    get count() { return count; },
  };
}
