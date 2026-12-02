// Underwater look: animated caustics and current sway patched into the standard
// Lambert material, additive god rays, marine snow, regulator bubbles, item glints,
// the rippling surface seen from below and a colour-grade pass. All made in code.
import * as THREE from 'three';
import { rng } from './util.js';

/** Uniforms shared by every patched material. */
export const U = {
  uTime: { value: 0 }, uCaus: { value: null }, uCausStr: { value: 1 }, uSway: { value: 1 },
  uGlow: { value: 1 }, uLampPos: { value: new THREE.Vector3() }, uLampDir: { value: new THREE.Vector3(0, -1, 0) }, uLampOn: { value: 1 },
};

/** A tileable caustic network: thin bright Voronoi cell borders. */
export function causticTexture(size = 128, cells = 6, seed = 7) {
  const r = rng(seed), pts = [];
  for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) pts.push([(i + r()) / cells, (j + r()) / cells]);
  const data = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size; let f1 = 9, f2 = 9;
    const ci = Math.floor(u * cells), cj = Math.floor(v * cells);
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = (ci + di + cells) % cells, jj = (cj + dj + cells) % cells, p = pts[jj * cells + ii];
      const px = p[0] + (ci + di - ii) / cells, py = p[1] + (cj + dj - jj) / cells;
      const dx = u - px, dy = v - py, d = Math.sqrt(dx * dx + dy * dy);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
    }
    const e = Math.max(0, 1 - (f2 - f1) * cells * 2.4);
    data[y * size + x] = Math.round(Math.pow(e, 3.2) * 255);
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RedFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

const CAUS_GLSL = `
uniform sampler2D uCaus; uniform float uTime, uCausStr, uSway, uGlow;
varying vec3 vWPos; varying vec3 vWN;
float caus(vec3 wp){
  vec2 p = wp.xz * 0.085 + wp.y * 0.01;
  float a = texture2D(uCaus, p + vec2(uTime * 0.021, uTime * 0.013)).r;
  float b = texture2D(uCaus, p * 1.31 + vec2(-uTime * 0.017, uTime * 0.024) + 0.37).r;
  return min(a, b) * 2.2 + a * b * 1.2;
}`;

/**
 * Patch a Lambert material: caustics on upward faces near the surface, an optional
 * coherent current sway (amplitude grows with height above the instance's base), an
 * optional emissive glow from vertex colours (bioluminescence) that fog barely hides.
 */
export function patch(mat, o = {}) {
  const sway = o.sway || 0, glow = o.glow || 0, caus = o.caustics !== false, height = o.height || 1, fogMul = o.fogMul ?? 1, wiggle = o.wiggle || 0;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    let vs = sh.vertexShader, fs = sh.fragmentShader;
    vs = vs.replace('#include <common>', `#include <common>\n${CAUS_GLSL}\n`);
    vs = vs.replace('#include <begin_vertex>', `vec3 transformed = vec3(position);
      #ifdef USE_INSTANCING
        mat3 im3 = mat3(instanceMatrix); float s2 = max(dot(im3[0], im3[0]), 1e-6);
        vec3 base = instanceMatrix[3].xyz; float iid = float(gl_InstanceID);
      #else
        mat3 im3 = mat3(1.0); float s2 = 1.0; vec3 base = vec3(0.0); float iid = 0.0;
      #endif
      ${sway ? `{
        #ifdef USE_INSTANCING
          float hh = max(((instanceMatrix * vec4(position, 1.0)).y - base.y) * ${(o.swayDir || 1).toFixed(1)}, 0.0) / ${height.toFixed(2)};
        #else
          float hh = max(position.y * ${(o.swayDir || 1).toFixed(1)}, 0.0) / ${height.toFixed(2)};
        #endif
        float k = hh * hh * ${sway.toFixed(3)} * uSway;
        vec3 w = vec3(sin(uTime * 0.8 + base.x * 0.11 + base.z * 0.07 + hh * 1.7) + 0.35, 0.0, cos(uTime * 0.63 + base.z * 0.13 + hh * 1.3) * 0.7);
        transformed += (transpose(im3) * (w * k)) / s2;
      }` : ''}
      ${wiggle ? `transformed.x += sin(uTime * 11.0 + iid * 1.71 + position.z * 7.0) * ${wiggle.toFixed(3)} * clamp(0.25 - position.z * 1.8, 0.0, 1.4);` : ''}`);
    vs = vs.replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
      {
        vec4 wq = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wq = instanceMatrix * wq;
        #endif
        vWPos = (modelMatrix * wq).xyz;
        vWN = normalize(mat3(modelMatrix) * (im3 * objectNormal));
      }`);
    fs = fs.replace('#include <common>', `#include <common>\n${CAUS_GLSL}\n`);
    fs = fs.replace('#include <opaque_fragment>', `
      ${caus ? `{
        float up = clamp(vWN.y * 0.85 + 0.15, 0.0, 1.0);
        float dfade = exp(min(vWPos.y, 0.0) / 24.0);
        outgoingLight += diffuseColor.rgb * caus(vWPos) * up * dfade * uCausStr * vec3(0.75, 1.0, 0.95);
      }` : ''}
      ${glow ? `{
        float pulse = 0.75 + 0.25 * sin(uTime * 1.6 + vWPos.x * 0.7 + vWPos.z * 0.5);
        #ifdef USE_COLOR
          outgoingLight += vColor.rgb * ${glow.toFixed(2)} * pulse * uGlow;
        #endif
      }` : ''}
      #include <opaque_fragment>`);
    if (fogMul !== 1) fs = fs.replace('#include <fog_fragment>', `#ifdef USE_FOG
      float fogFactor = 1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth * ${(fogMul * fogMul).toFixed(3)});
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
      #endif`);
    sh.vertexShader = vs; sh.fragmentShader = fs;
  };
  mat.customProgramCacheKey = () => `ds${sway}|${glow}|${caus}|${height}|${fogMul}|${wiggle}|${o.swayDir || 1}`;
  return mat;
}

/** Soft additive shafts of light from the surface that follow the camera. */
export function createRays(scene, max = 16) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, -1, 0, -0.5, -1, 0], 3));
  g.setIndex([0, 2, 1, 0, 3, 2]);
  const aPos = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3), aSize = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
  g.setAttribute('aPos', aPos); g.setAttribute('aSize', aSize); g.instanceCount = max;
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uStr: { value: 1 }, uTint: { value: new THREE.Color(0.5, 0.86, 0.92) }, uLean: { value: new THREE.Vector2(0.18, 0.1) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aPos; attribute vec3 aSize; uniform vec2 uLean; varying vec2 vUv; varying float vFade, vY, vSeed;
      void main(){
        vec3 c = aPos; float w = aSize.x, h = aSize.y;
        vec3 toCam = cameraPosition - c; toCam.y = 0.0; toCam = normalize(toCam + 1e-4);
        vec3 right = vec3(toCam.z, 0.0, -toCam.x);
        float y = position.y * h;
        vec3 p = c + right * position.x * w * (1.0 - position.y * 0.6) + vec3(uLean.x * -y, y, uLean.y * -y);
        vUv = vec2(position.x + 0.5, -position.y); vY = p.y; vSeed = aSize.z;
        float d = distance(p, cameraPosition);
        vFade = smoothstep(2.0, 9.0, d) * (1.0 - smoothstep(45.0, 75.0, d));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `uniform float uTime, uStr; uniform vec3 uTint; varying vec2 vUv; varying float vFade, vY, vSeed;
      void main(){
        float x = vUv.x;
        float edge = smoothstep(0.0, 0.32, x) * smoothstep(1.0, 0.68, x);
        float streak = 0.55 + 0.45 * sin(x * 9.0 + vSeed * 6.0 + uTime * 0.25) * sin(x * 23.0 - uTime * 0.4 + vSeed);
        float flick = 0.7 + 0.3 * sin(uTime * (0.35 + vSeed * 0.2) + vSeed * 9.0);
        float vert = pow(1.0 - vUv.y, 1.6) * exp(vY / 26.0);
        float a = edge * streak * flick * vert * vFade * uStr;
        gl_FragColor = vec4(uTint * a * 0.24, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 5; scene.add(mesh);
  const r = rng(99), slots = [];
  for (let i = 0; i < max; i++) slots.push({ x: 1e5, z: 1e5, w: 0, h: 0, s: r() });
  function place(s, cx, cz, near) {
    const a = r() * Math.PI * 2, d = near ? 4 + r() * 40 : 34 + r() * 16;
    s.x = cx + Math.cos(a) * d; s.z = cz + Math.sin(a) * d; s.w = 1.6 + r() * 4.5; s.h = 40 + r() * 45;
  }
  let count = max;
  return {
    mat,
    setCount(n) { count = Math.min(max, n); g.instanceCount = count; },
    update(cam, depth, strength) {
      mat.uniforms.uStr.value = strength;
      let dirty = false;
      for (let i = 0; i < count; i++) {
        const s = slots[i], dx = s.x - cam.x, dz = s.z - cam.z;
        if (dx * dx + dz * dz > 52 * 52 || s.w === 0) { place(s, cam.x, cam.z, s.w === 0); dirty = true; }
        if (dirty) { aPos.setXYZ(i, s.x, 0, s.z); aSize.setXYZ(i, s.w, s.h, s.s); }
      }
      if (dirty) { aPos.needsUpdate = true; aSize.needsUpdate = true; }
      mesh.visible = strength > 0.01 && depth < 95;
    },
    reset() { for (const s of slots) s.w = 0; },
  };
}

/** Marine snow: points wrapped around the camera on the GPU, brighter in the lamp beam. */
export function createSnow(scene, max = 1800, box = 26) {
  const r = rng(5), pos = new Float32Array(max * 3), sz = new Float32Array(max);
  for (let i = 0; i < max; i++) { pos[i * 3] = r() * box; pos[i * 3 + 1] = r() * box; pos[i * 3 + 2] = r() * box; sz[i] = 0.6 + r() * r() * 2.2; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSz', new THREE.BufferAttribute(sz, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uBox: { value: box }, uPx: { value: 1 }, uLampPos: U.uLampPos, uLampDir: U.uLampDir, uLampOn: U.uLampOn, uAmb: { value: 0.5 }, uCol: { value: new THREE.Color(0.7, 0.85, 0.85) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aSz; uniform float uTime, uBox, uPx, uLampOn, uAmb; uniform vec3 uLampPos, uLampDir; varying float vA;
      void main(){
        vec3 q = position + vec3(sin(uTime * 0.3 + position.y) * 0.3, -uTime * 0.12, cos(uTime * 0.23 + position.x) * 0.3);
        vec3 p = cameraPosition + mod(q - cameraPosition, uBox) - uBox * 0.5;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float d = -mv.z;
        vec3 L = p - uLampPos; float ld = length(L);
        float beam = smoothstep(0.82, 0.97, dot(L / max(ld, 1e-3), uLampDir)) * (1.0 - smoothstep(4.0, 22.0, ld)) * uLampOn;
        float edge = 1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(p - cameraPosition));
        vA = (uAmb * 0.35 + beam * 1.6) * edge * smoothstep(0.3, 1.2, d);
        gl_PointSize = clamp(aSz * uPx * 26.0 / max(d, 0.5), 1.0, 9.0 * uPx);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 uCol; varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(c)) * vA; gl_FragColor = vec4(uCol * a, 1.0); }`,
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 6; scene.add(pts);
  return { mat, setCount(n) { g.setDrawRange(0, Math.min(max, n)); }, set px(v) { mat.uniforms.uPx.value = v; } };
}

/** Pooled bubbles: regulator exhales, vents, flares. CPU-simulated, drawn as one Points object. */
export function createBubbles(scene, max = 320) {
  const pos = new Float32Array(max * 3), size = new Float32Array(max), alpha = new Float32Array(max);
  const g = new THREE.BufferGeometry();
  const pa = new THREE.BufferAttribute(pos, 3), sa = new THREE.BufferAttribute(size, 1), aa = new THREE.BufferAttribute(alpha, 1);
  pa.setUsage(THREE.DynamicDrawUsage); sa.setUsage(THREE.DynamicDrawUsage); aa.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', pa); g.setAttribute('aSize', sa); g.setAttribute('aA', aa);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uPx: { value: 1 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float aSize, aA; uniform float uPx; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vA = aA; gl_PointSize = clamp(aSize * uPx * 300.0 / max(-mv.z, 0.3), 0.0, 40.0 * uPx); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c); if (r > 0.5) discard;
        float rim = smoothstep(0.28, 0.47, r) * (1.0 - smoothstep(0.47, 0.5, r));
        float hi = smoothstep(0.16, 0.0, length(c - vec2(-0.15, -0.15)));
        gl_FragColor = vec4(vec3(0.8, 0.95, 1.0), (rim * 0.75 + hi * 0.9 + 0.06) * vA); }`,
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 7; scene.add(pts);
  const B = []; for (let i = 0; i < max; i++) B.push({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0, t: 0, life: 0, ph: 0 });
  let n = 0, cap = max;
  return {
    mat, get count() { return n; },
    setCap(c) { cap = Math.min(max, c); },
    emit(x, y, z, k = 1, spread = 0.1, sz = 0.05, up = 0.8) {
      for (let j = 0; j < k; j++) {
        let b = null; for (let i = 0; i < cap; i++) if (!B[i].on) { b = B[i]; break; }
        if (!b) return;
        Object.assign(b, { on: true, x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread, z: z + (Math.random() - 0.5) * spread, vx: (Math.random() - 0.5) * 0.3, vy: up * (0.6 + Math.random() * 0.6), vz: (Math.random() - 0.5) * 0.3, s: sz * (0.5 + Math.random()), t: 0, life: 2.5 + Math.random() * 3, ph: Math.random() * 6 });
      }
    },
    update(dt, surfaceY = 0) {
      n = 0;
      for (let i = 0; i < max; i++) {
        const b = B[i];
        if (b.on) {
          b.t += dt; b.vy = Math.min(b.vy + dt * 0.9, 1.6 + b.s * 6); b.vx *= 0.98; b.vz *= 0.98;
          b.x += (b.vx + Math.sin(b.t * 7 + b.ph) * 0.15) * dt; b.y += b.vy * dt; b.z += (b.vz + Math.cos(b.t * 6 + b.ph) * 0.15) * dt;
          if (b.t > b.life || b.y > surfaceY - 0.05) b.on = false;
        }
        if (b.on) { pos[n * 3] = b.x; pos[n * 3 + 1] = b.y; pos[n * 3 + 2] = b.z; size[n] = b.s * (1 + b.t * 0.08); alpha[n] = Math.min(1, b.t * 6) * Math.min(1, (b.life - b.t) * 2); n++; }
      }
      g.setDrawRange(0, n); pa.needsUpdate = sa.needsUpdate = aa.needsUpdate = true;
      pa.clearUpdateRanges(); pa.addUpdateRange(0, n * 3); sa.clearUpdateRanges(); sa.addUpdateRange(0, n); aa.clearUpdateRanges(); aa.addUpdateRange(0, n);
    },
    clear() { for (const b of B) b.on = false; n = 0; g.setDrawRange(0, 0); },
  };
}

/** Twinkling glints that mark every loose valuable, so they read in the dark. */
export function createGlints(scene, max = 96) {
  const pos = new Float32Array(max * 3), on = new Float32Array(max), col = new Float32Array(max * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aOn', new THREE.BufferAttribute(on, 1)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aOn; attribute vec3 aCol; uniform float uTime, uPx; varying float vA; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = -mv.z;
        float tw = 0.55 + 0.45 * sin(uTime * 3.1 + position.x * 3.7 + position.z * 2.3);
        vA = aOn * tw * (1.0 - smoothstep(22.0, 40.0, d)); vC = aCol;
        gl_PointSize = aOn * clamp(uPx * 90.0 / max(d, 0.8), 3.0, 46.0) * (0.75 + tw * 0.4); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vA; varying vec3 vC;
      void main(){ vec2 c = gl_PointCoord - 0.5; float s = max(0.0, 1.0 - abs(c.x) * 14.0) * smoothstep(0.5, 0.0, abs(c.y)) + max(0.0, 1.0 - abs(c.y) * 14.0) * smoothstep(0.5, 0.0, abs(c.x));
        float core = smoothstep(0.22, 0.0, length(c)); gl_FragColor = vec4(vC * (s * 0.8 + core) * vA, 1.0); }`,
  });
  const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts);
  return {
    mat,
    set(list) { // list of {x,y,z,taken,color:[r,g,b]}
      const n = Math.min(max, list.length);
      for (let i = 0; i < max; i++) {
        const it = list[i];
        if (i < n) { pos[i * 3] = it.x; pos[i * 3 + 1] = it.y + 0.15; pos[i * 3 + 2] = it.z; on[i] = it.taken ? 0 : 1; col[i * 3] = it.glint[0]; col[i * 3 + 1] = it.glint[1]; col[i * 3 + 2] = it.glint[2]; } else on[i] = 0;
      }
      g.attributes.position.needsUpdate = g.attributes.aOn.needsUpdate = g.attributes.aCol.needsUpdate = true;
      g.setDrawRange(0, n);
    },
    hide(i) { on[i] = 0; g.attributes.aOn.needsUpdate = true; },
  };
}

/** The sea surface seen from below: bright Snell's window, darker reflection outside it. */
export function createSurface(scene) {
  const g = new THREE.PlaneGeometry(900, 900, 1, 1); g.rotateX(Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uCaus: U.uCaus, uFog: { value: new THREE.Color() }, uBright: { value: 1 } }, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uTime, uBright; uniform sampler2D uCaus; uniform vec3 uFog; varying vec3 vW;
      void main(){
        vec3 V = vW - cameraPosition; float d = length(V); V /= d;
        float up = clamp(V.y, 0.0, 1.0);
        float rip = texture2D(uCaus, vW.xz * 0.05 + vec2(uTime * 0.02, uTime * 0.012)).r + texture2D(uCaus, vW.xz * 0.031 - vec2(uTime * 0.015, -uTime * 0.02)).r;
        float win = smoothstep(0.6, 0.78, up);
        vec3 sky = vec3(0.78, 0.97, 1.0) * (0.85 + rip * 0.5);
        vec3 refl = vec3(0.05, 0.3, 0.38) * (0.8 + rip * 0.4);
        vec3 c = mix(refl, sky, win) * uBright;
        float f = 1.0 - exp(-d * 0.012);
        gl_FragColor = vec4(mix(c, uFog, f), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(g, mat); scene.add(m);
  return { mesh: m, mat };
}

/** Colour grade: gentle wobble, teal tint, lifted blacks, vignette and a little grain. */
export function createPost(renderer) {
  let rt = null, enabled = true, samples = 0, W = 1, H = 1;
  const uniforms = { tDiffuse: { value: null }, uTime: U.uTime, uDeep: { value: 0 }, uWarp: { value: 1 }, uHurt: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uDeep, uWarp, uHurt; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv + vec2(sin(vUv.y * 18.0 + uTime * 1.3), cos(vUv.x * 15.0 + uTime * 1.1)) * 0.0012 * uWarp;
        vec3 c = texture2D(tDiffuse, uv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 1.05 - uDeep * 0.25);
        c = c * mix(vec3(0.96, 1.02, 1.03), vec3(0.85, 1.0, 1.12), uDeep) + mix(vec3(0.0, 0.012, 0.02), vec3(0.0, 0.008, 0.02), uDeep);
        c = c / (1.0 + c * 0.18) * 1.12;
        vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * (0.75 + uDeep * 0.5);
        c += (h(vUv * 517.0 + fract(uTime)) - 0.5) * 0.018;
        c = mix(c, c * vec3(1.25, 0.6, 0.6), uHurt * smoothstep(0.15, 0.55, length(q)));
        gl_FragColor = vec4(max(c, 0.0), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  const quad = new THREE.Mesh(geo, mat); quad.frustumCulled = false;
  const pScene = new THREE.Scene(); pScene.add(quad);
  const pCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  function build() {
    if (rt) rt.dispose();
    rt = new THREE.WebGLRenderTarget(W, H, { samples, colorSpace: THREE.SRGBColorSpace, type: THREE.UnsignedByteType, depthBuffer: true });
    uniforms.tDiffuse.value = rt.texture;
  }
  return {
    uniforms,
    setSize(w, h) { W = Math.max(1, Math.round(w)); H = Math.max(1, Math.round(h)); if (enabled) { if (!rt) build(); else rt.setSize(W, H); } },
    configure(on, msaa) { enabled = on; if (on && (!rt || samples !== msaa)) { samples = msaa; build(); } if (!on && rt) { rt.dispose(); rt = null; } },
    get enabled() { return enabled; },
    render(scene, camera) {
      if (!enabled) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
      renderer.setRenderTarget(rt); renderer.render(scene, camera);
      renderer.setRenderTarget(null); renderer.render(pScene, pCam);
    },
  };
}
