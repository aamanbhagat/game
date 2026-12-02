// Sky, light and weather: one look per weather (dusk, rain, fog, snowfall,
// night), a sky dome with procedural clouds and stars, an environment map for
// reflections made from that sky, and rain streaks or snowflakes around the camera.
import * as THREE from 'three';

export const LOOKS = {
  clear: { top: 0x2c3e7a, horizon: 0xf3a274, bottom: 0x5d4f66, sun: 0xffb06a, sunI: 2.9, elev: 0.12, az: 1.15, hemiSky: 0xb0bfe8, hemiGround: 0x7a5a44, hemiI: 1.75,
    fog: 0xe2a685, near: 160, far: 1150, clouds: 0.45, cloudLit: 0xffb48a, cloudDark: 0x7a5a7a, stars: 0, exposure: 1.0, light: 1, wet: 0,
    mtn: { peak: 0x5a5478, base: 0x3d3a52, haze: 0xd99a86, snow: 0xf6d6c8 } },
  rain: { top: 0x46505c, horizon: 0x8d98a3, bottom: 0x4b5058, sun: 0xc6d0de, sunI: 0.55, elev: 0.6, az: 1.2, hemiSky: 0xb7c2d0, hemiGround: 0x5d6058, hemiI: 1.75,
    fog: 0x8f9aa5, near: 30, far: 430, clouds: 0.96, cloudLit: 0x9aa4b0, cloudDark: 0x4a525c, stars: 0, exposure: 1.05, light: 0.8, wet: 1,
    mtn: { peak: 0x6a7480, base: 0x55606a, haze: 0x8f9aa5, snow: 0xc8d0d8 } },
  fog: { top: 0xaab4be, horizon: 0xc5cbd0, bottom: 0x9aa0a6, sun: 0xf2eadc, sunI: 0.6, elev: 0.3, az: 0.8, hemiSky: 0xd4d9de, hemiGround: 0x7a7c70, hemiI: 1.6,
    fog: 0xc3c9ce, near: 4, far: 165, clouds: 0.7, cloudLit: 0xd8dde2, cloudDark: 0xa6adb4, stars: 0, exposure: 1.0, light: 0.95, wet: 0.3,
    mtn: { peak: 0xb8c0c8, base: 0xb0b8c0, haze: 0xc5cbd0, snow: 0xd6dce2 } },
  snow: { top: 0x8c9cb0, horizon: 0xd6dde6, bottom: 0xa8b2be, sun: 0xe6eeff, sunI: 0.8, elev: 0.25, az: 0.6, hemiSky: 0xe0e8f2, hemiGround: 0x8a909c, hemiI: 1.4,
    fog: 0xd3dae3, near: 20, far: 360, clouds: 0.9, cloudLit: 0xe8eef6, cloudDark: 0xa0abb8, stars: 0, exposure: 1.0, light: 1, wet: 0,
    mtn: { peak: 0xc2ccd8, base: 0xaab4c0, haze: 0xd3dae3, snow: 0xf2f6fa } },
  night: { top: 0x040915, horizon: 0x18223c, bottom: 0x05070c, sun: 0x9fb6e6, sunI: 0.32, elev: 0.55, az: -0.9, hemiSky: 0x3e4c70, hemiGround: 0x12121a, hemiI: 0.6,
    fog: 0x111a2e, near: 40, far: 520, clouds: 0.25, cloudLit: 0x34405e, cloudDark: 0x0c1220, stars: 1, exposure: 1.1, light: 0.35, wet: 0,
    mtn: { peak: 0x141c30, base: 0x0c1220, haze: 0x141d32, snow: 0x5a6680 } },
};

const SKY_VS = 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }';
const SKY_FS = `
uniform vec3 uTop, uHorizon, uBottom, uSunDir, uSunCol, uCloudLit, uCloudDark; uniform float uClouds, uStars, uTime, uMoon;
varying vec3 vDir;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += vn(p) * a; p = p * 2.07 + 13.1; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vDir); float h = d.y;
  vec3 col = h > 0.0 ? mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.5)) : mix(uHorizon, uBottom, pow(clamp(-h * 4.0, 0.0, 1.0), 0.5));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(s, 5.0) * 0.32 + pow(s, 48.0) * 0.5) * (1.0 - uMoon * 0.85);
  col += uSunCol * smoothstep(0.9993, 0.9997, s) * (uMoon > 0.5 ? 1.4 : 3.0);
  if (uStars > 0.0 && h > 0.0) {
    vec3 q = floor(d * 380.0); float r = fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    col += vec3(0.85, 0.9, 1.0) * step(0.9975, r) * uStars * smoothstep(0.02, 0.35, h) * (0.5 + 0.5 * fract(r * 91.0));
  }
  if (uClouds > 0.0 && h > -0.02) {
    vec2 uv = d.xz / (h + 0.12) * 1.6 + vec2(uTime * 0.004, 0.0);
    float c = fbm(uv) * 0.8 + fbm(uv * 3.1 + 7.0) * 0.35;
    float cov = smoothstep(1.0 - uClouds * 0.75, 1.08 - uClouds * 0.55, c) * smoothstep(-0.02, 0.12, h);
    vec3 cc = mix(uCloudDark, uCloudLit, clamp(pow(s, 3.0) * 0.8 + c * 0.5 - 0.15, 0.0, 1.0));
    col = mix(col, cc, cov * 0.92);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createEnv(renderer, scene) {
  const uniforms = {
    uTop: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunCol: { value: new THREE.Color() }, uCloudLit: { value: new THREE.Color() }, uCloudDark: { value: new THREE.Color() }, uClouds: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 }, uMoon: { value: 0 },
  };
  const skyMat = new THREE.ShaderMaterial({ uniforms, vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), skyMat);
  sky.scale.setScalar(4000); sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.castShadow = true; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  const sc = sun.shadow.camera; sc.left = -40; sc.right = 40; sc.top = 40; sc.bottom = -40; sc.near = 1; sc.far = 260;
  scene.add(sun, sun.target);
  scene.fog = new THREE.Fog(0xffffff, 100, 1000);
  const sunDir = new THREE.Vector3();
  let look = LOOKS.clear, envRT = null;
  const pmrem = new THREE.PMREMGenerator(renderer);

  function apply(key, yawBias = 0) {
    look = LOOKS[key] || LOOKS.clear;
    const L = look;
    uniforms.uTop.value.set(L.top); uniforms.uHorizon.value.set(L.horizon); uniforms.uBottom.value.set(L.bottom);
    uniforms.uSunCol.value.set(L.sun); uniforms.uCloudLit.value.set(L.cloudLit); uniforms.uCloudDark.value.set(L.cloudDark);
    uniforms.uClouds.value = L.clouds; uniforms.uStars.value = L.stars; uniforms.uMoon.value = key === 'night' ? 1 : 0;
    const az = L.az + yawBias;
    sunDir.set(Math.sin(az) * Math.cos(L.elev), Math.sin(L.elev), -Math.cos(az) * Math.cos(L.elev)).normalize();
    uniforms.uSunDir.value.copy(sunDir);
    hemi.color.set(L.hemiSky); hemi.groundColor.set(L.hemiGround); hemi.intensity = L.hemiI;
    sun.color.set(L.sun); sun.intensity = L.sunI;
    scene.fog.color.set(L.fog); scene.fog.near = L.near; scene.fog.far = L.far;
    renderer.toneMappingExposure = L.exposure;
    // reflections: an environment map rendered from the sky alone
    const envScene = new THREE.Scene();
    const s2 = new THREE.Mesh(sky.geometry, skyMat); s2.scale.setScalar(100); envScene.add(s2);
    if (envRT) envRT.dispose();
    envRT = pmrem.fromScene(envScene, 0.02, 0.1, 400);
    return envRT.texture;
  }
  function follow(target, camPos, dist) {
    sky.position.copy(camPos);
    const half = Math.max(22, Math.min(60, dist));
    if (Math.abs(sc.right - half) > 2) { sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.updateProjectionMatrix(); }
    sun.target.position.copy(target);
    sun.position.copy(target).addScaledVector(sunDir, 120);
    // snap the shadow camera to texels so shadows do not shimmer as the car moves
    const size = sun.shadow.mapSize.x || 1024, texel = (half * 2) / size;
    sun.target.position.x = Math.round(sun.target.position.x / texel) * texel; sun.target.position.z = Math.round(sun.target.position.z / texel) * texel;
    sun.position.x = Math.round(sun.position.x / texel) * texel; sun.position.z = Math.round(sun.position.z / texel) * texel;
  }
  return {
    sky, hemi, sun, uniforms, apply, follow,
    get look() { return look; }, get sunDir() { return sunDir; }, get envMap() { return envRT ? envRT.texture : null; },
    tick(t) { uniforms.uTime.value = t; },
  };
}

// ---------------- rain and snow around the camera ----------------
export function createPrecip(scene) {
  const BOX = new THREE.Vector3(46, 26, 46);
  const n = 2200;
  // rain: short lines
  const rg = new THREE.BufferGeometry();
  const seeds = new Float32Array(n * 2 * 3), ends = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const a = Math.random(), b = Math.random(), c = Math.random(); for (let k = 0; k < 2; k++) { seeds.set([a, b, c], (i * 2 + k) * 3); ends[i * 2 + k] = k; } }
  rg.setAttribute('position', new THREE.BufferAttribute(seeds, 3)); rg.setAttribute('end', new THREE.BufferAttribute(ends, 1));
  const common = { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uBox: { value: BOX }, uVel: { value: new THREE.Vector3() }, uCol: { value: new THREE.Color(0xc8d2de) }, uA: { value: 0.32 } };
  const rainMat = new THREE.ShaderMaterial({
    uniforms: common, transparent: true, depthWrite: false, fog: false,
    vertexShader: `attribute float end; uniform float uTime; uniform vec3 uCam, uBox, uVel; varying float vA;
      void main(){ vec3 fall = vec3(1.5, -24.0, 0.6) - uVel * 0.6; vec3 p = position * uBox + fall * uTime; p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
        p -= normalize(fall) * end * 0.9; vA = 1.0 - end * 0.7; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
    fragmentShader: 'uniform vec3 uCol; uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(uCol, uA * vA); }',
  });
  const rain = new THREE.LineSegments(rg, rainMat); rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  // snow: soft points
  const sg = new THREE.BufferGeometry(), sp = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) sp[i] = Math.random();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snowMat = new THREE.ShaderMaterial({
    uniforms: { ...common, uScale: { value: 300 } }, transparent: true, depthWrite: false, fog: false,
    vertexShader: `uniform float uTime, uScale; uniform vec3 uCam, uBox, uVel;
      void main(){ vec3 fall = vec3(0.6, -2.4, 0.3) - uVel * 0.35; vec3 p = position * uBox + fall * uTime; p.x += sin(uTime * 0.9 + position.y * 40.0) * 0.8; p.z += cos(uTime * 0.7 + position.x * 30.0) * 0.8;
        p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam; vec4 mv = viewMatrix * vec4(p, 1.0); gl_PointSize = clamp(uScale * 0.09 / -mv.z, 1.0, 14.0); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: 'uniform vec3 uCol; uniform float uA; void main(){ vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; gl_FragColor = vec4(uCol, uA * (1.0 - d)); }',
  });
  const snow = new THREE.Points(sg, snowMat); snow.frustumCulled = false; snow.visible = false; scene.add(snow);
  let mode = 'none';
  return {
    set(weather, density = 1) {
      mode = weather === 'rain' ? 'rain' : weather === 'snow' ? 'snow' : 'none';
      rain.visible = mode === 'rain'; snow.visible = mode === 'snow';
      const cnt = Math.round(n * density);
      rg.setDrawRange(0, cnt * 2); sg.setDrawRange(0, cnt);
      common.uCol.value.set(mode === 'snow' ? 0xffffff : 0xc8d2de); common.uA.value = mode === 'snow' ? 0.85 : 0.3;
    },
    update(t, cam, vel, h) { common.uTime.value = t; common.uCam.value.copy(cam); common.uVel.value.copy(vel); snowMat.uniforms.uScale.value = h; },
    get mode() { return mode; },
  };
}
