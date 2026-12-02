// Fire and weather effects: instanced flame billboards with a procedural
// flicker shader, pooled camera-facing particles (smoke, embers, water,
// dust, retardant, steam) and rain streaks. All pools have fixed sizes.
import * as THREE from 'three';
import { fxr as R } from './util.js';

export const NOISE = `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;

function quad() {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}
function inst(g, name, n, size) { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a; }

/** Flames: one instance per tongue of fire; rewritten every frame from the burning cells. */
export function createFlames(scene, MAX) {
  const g = quad();
  const aPos = inst(g, 'iPos', MAX, 4), aSize = inst(g, 'iSize', MAX, 2);
  g.instanceCount = 0;
  const uniforms = { uTime: { value: 0 }, uRight: { value: new THREE.Vector3(1, 0, 0) }, uWind: { value: new THREE.Vector2() }, uBright: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    // premultiplied 'over' with a little extra light: tongues read as solid shapes and never blow out to white
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `
      attribute vec4 iPos; attribute vec2 iSize; uniform vec3 uRight; uniform float uTime; uniform vec2 uWind;
      varying vec2 vUv; varying float vSeed; varying float vHeat;
      void main(){
        vec3 p = iPos.xyz + uRight * position.x * iSize.x + vec3(0.0, position.y * iSize.y, 0.0);
        float s = sin(uTime * 3.1 + iPos.w * 37.0) * 0.12;
        p.xz += (uWind + vec2(s, s * 0.6)) * position.y * position.y * iSize.y * 0.55;
        vUv = vec2(position.x + 0.5, position.y); vSeed = iPos.w; vHeat = iSize.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime; uniform float uBright; varying vec2 vUv; varying float vSeed; varying float vHeat; ${NOISE}
      void main(){
        float t = uTime * (1.7 + vSeed * 0.9);
        float y = vUv.y;
        // turbulence bends the tongue more toward its tip
        float bend = (vn(vec2(y * 1.7 - t * 1.2, vSeed * 23.0)) - 0.5) * 0.55 * y;
        float x = vUv.x - 0.5 - bend;
        // a teardrop: rounded foot, tapering tip
        float w = 0.44 * pow(max(0.0, 1.0 - y), 0.65) * smoothstep(-0.06, 0.16, y);
        float e = vn(vec2(vUv.x * 4.5 + vSeed * 7.0, y * 3.6 - t * 2.0)) * 0.55 + vn(vec2(vUv.x * 10.0 - vSeed * 5.0, y * 8.0 - t * 3.3)) * 0.45;
        float body = 1.0 - abs(x) / max(w, 0.001) + (e - 0.5) * (0.55 + y * 0.9);
        body -= smoothstep(0.45, 1.0, y) * (0.35 + e * 0.75);
        float a = smoothstep(0.0, 0.32, body);
        if (a < 0.01) discard;
        float core = smoothstep(0.3, 0.95, body) * (1.0 - y * 0.75);
        vec3 col = mix(vec3(0.78, 0.1, 0.02), vec3(1.0, 0.44, 0.05), smoothstep(0.0, 0.5, body));
        col = mix(col, vec3(1.0, 0.8, 0.34), core * 0.85);
        gl_FragColor = vec4(col * a * uBright, a * 0.72);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 3;
  scene.add(mesh);
  let n = 0, cap = MAX;
  return {
    mesh, uniforms,
    get count() { return n; }, get max() { return cap; },
    set limit(v) { cap = Math.min(MAX, v); },
    begin() { n = 0; },
    add(x, y, z, w, h, seed) { if (n >= cap) return false; const k = n++; aPos.array[k * 4] = x; aPos.array[k * 4 + 1] = y; aPos.array[k * 4 + 2] = z; aPos.array[k * 4 + 3] = seed; aSize.array[k * 2] = w; aSize.array[k * 2 + 1] = h; return true; },
    end() { g.instanceCount = n; aPos.needsUpdate = true; aSize.needsUpdate = true; aPos.addUpdateRange?.(0, n * 4); aSize.addUpdateRange?.(0, n * 2); },
    dispose() { scene.remove(mesh); g.dispose(); mat.dispose(); },
  };
}

/**
 * Camera-facing round particles. `soft` draws smoky puffs with noise,
 * otherwise a glowing dot. Each particle: position, velocity, size growth,
 * life, colour, alpha, buoyancy and drag.
 */
export function createParticles(scene, MAX, { additive = false, soft = false, order = 2 } = {}) {
  const g = quad();
  const aPos = inst(g, 'iPos', MAX, 4), aCol = inst(g, 'iCol', MAX, 4);
  g.instanceCount = 0;
  const uniforms = { uRight: { value: new THREE.Vector3(1, 0, 0) }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uTime: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    vertexShader: `
      attribute vec4 iPos; attribute vec4 iCol; uniform vec3 uRight; uniform vec3 uUp;
      varying vec2 vUv; varying vec4 vCol; varying float vSeed;
      void main(){
        vec3 p = iPos.xyz + (uRight * position.x + uUp * (position.y - 0.5)) * iPos.w;
        vUv = vec2(position.x + 0.5, position.y); vCol = iCol; vSeed = fract(iPos.x * 3.7 + iPos.z * 1.3);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      varying vec2 vUv; varying vec4 vCol; varying float vSeed; uniform float uTime; ${NOISE}
      void main(){
        vec2 d = vUv - 0.5; float r = length(d) * 2.0;
        ${soft ? `float n = vn(vUv * 3.0 + vec2(vSeed * 13.0, uTime * 0.15)) * 0.55 + vn(vUv * 6.5 - vec2(uTime * 0.1, vSeed * 7.0)) * 0.45;
        float a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.55) * vCol.a;
        vec3 c = vCol.rgb * (0.82 + n * 0.32);` : `float a = smoothstep(1.0, 0.0, r); a *= a * vCol.a; vec3 c = vCol.rgb;`}
        if (a < 0.004) discard;
        gl_FragColor = ${additive ? 'vec4(c * a, a)' : 'vec4(c, a)'};
      }`,
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = order;
  scene.add(mesh);
  // per particle: x y z vx vy vz size grow life max r g b a buoy drag
  const F = 16, d = new Float32Array(MAX * F);
  let n = 0, cap = MAX;
  function emit(x, y, z, vx, vy, vz, size, grow, life, r, gg, b, a, buoy = 0, drag = 0) {
    let i; if (n < cap) i = n++; else i = (R() * n) | 0;
    const o = i * F;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = vx; d[o + 4] = vy; d[o + 5] = vz; d[o + 6] = size; d[o + 7] = grow; d[o + 8] = life; d[o + 9] = life;
    d[o + 10] = r; d[o + 11] = gg; d[o + 12] = b; d[o + 13] = a; d[o + 14] = buoy; d[o + 15] = drag;
  }
  function update(dt, wx, wz, ground) {
    for (let i = 0; i < n; i++) {
      const o = i * F;
      d[o + 8] -= dt;
      if (d[o + 8] <= 0 || (ground && d[o + 1] < ground(d[o], d[o + 2]) - 0.2)) { n--; if (i !== n) d.copyWithin(o, n * F, n * F + F); i--; continue; }
      const buoy = d[o + 14], drag = d[o + 15];
      d[o + 4] += buoy * dt;
      if (drag) { const k = Math.exp(-drag * dt); d[o + 3] = wx + (d[o + 3] - wx) * k; d[o + 5] = wz + (d[o + 5] - wz) * k; }
      d[o] += d[o + 3] * dt; d[o + 1] += d[o + 4] * dt; d[o + 2] += d[o + 5] * dt;
      d[o + 6] += d[o + 7] * dt;
    }
    const P = aPos.array, Cc = aCol.array;
    for (let i = 0; i < n; i++) {
      const o = i * F, k = d[o + 8] / d[o + 9];
      P[i * 4] = d[o]; P[i * 4 + 1] = d[o + 1]; P[i * 4 + 2] = d[o + 2]; P[i * 4 + 3] = Math.max(0.01, d[o + 6]);
      // fade in quickly, out slowly
      const fade = Math.min(1, (1 - k) * 8) * Math.min(1, k * 2.2);
      Cc[i * 4] = d[o + 10]; Cc[i * 4 + 1] = d[o + 11]; Cc[i * 4 + 2] = d[o + 12]; Cc[i * 4 + 3] = d[o + 13] * fade;
    }
    g.instanceCount = n; aPos.needsUpdate = true; aCol.needsUpdate = true;
  }
  return {
    mesh, uniforms, emit, update,
    get count() { return n; }, get max() { return cap; },
    set limit(v) { cap = Math.min(MAX, v); if (n > cap) n = cap; },
    clear() { n = 0; g.instanceCount = 0; },
    dispose() { scene.remove(mesh); g.dispose(); mat.dispose(); },
  };
}

/** Rain: streaks in a box that follows the camera target, animated in the shader. */
export function createRain(scene, MAX = 1400) {
  const pos = new Float32Array(MAX * 2 * 3), seed = new Float32Array(MAX * 2);
  for (let i = 0; i < MAX; i++) {
    const x = (R() - 0.5) * 60, y = R() * 30, z = (R() - 0.5) * 60, s = R();
    pos.set([x, y, z, x, y, z], i * 6); seed[i * 2] = 0; seed[i * 2 + 1] = 1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(seed, 1));
  const uniforms = { uTime: { value: 0 }, uCenter: { value: new THREE.Vector3() }, uAmount: { value: 0 }, uWind: { value: new THREE.Vector2() } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute float aEnd; uniform float uTime; uniform vec3 uCenter; uniform vec2 uWind; varying float vA;
      void main(){
        vec3 p = position;
        float y = mod(p.y - uTime * 22.0, 30.0);
        vec3 w = vec3(p.x + uWind.x * y * 0.25, y, p.z + uWind.y * y * 0.25);
        w.xz = mod(w.xz - uCenter.xz + 30.0, 60.0) - 30.0 + uCenter.xz;
        w.y += uCenter.y - 4.0 + aEnd * 0.9;
        w.xz += uWind * aEnd * 0.05;
        vA = aEnd;
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: `uniform float uAmount; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.86, 0.95, (0.15 + vA * 0.3) * uAmount); }`,
  });
  const mesh = new THREE.LineSegments(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.visible = false;
  scene.add(mesh);
  return { mesh, uniforms, set count(v) { g.setDrawRange(0, Math.min(MAX, v) * 2); } };
}
