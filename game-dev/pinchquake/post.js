// Cheap tilt-shift: render the scene into an (MSAA, sRGB) target, then one
// full-screen pass that blurs the top and bottom bands with a small spiral
// kernel, lifts saturation a touch and adds a soft vignette.
import * as THREE from 'three';

export function createPost(renderer) {
  let rt = null, enabled = true, samples = 4, taps = 12;
  const uniforms = {
    tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uFocus: { value: 0.45 }, uBand: { value: 0.16 }, uMax: { value: 6 },
    uSat: { value: 1.12 }, uVig: { value: 0.55 },
  };
  const make = (n) => new THREE.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus, uBand, uMax, uSat, uVig; varying vec2 vUv;
      void main(){
        float d = abs(vUv.y - uFocus);
        float rad = smoothstep(uBand, uBand + 0.34, d) * uMax;
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        if (rad > 0.35) {
          vec3 acc = c;
          for (int i = 0; i < ${n}; i++) {
            float fi = float(i);
            float a = fi * 2.39996, r = sqrt((fi + 0.5) / ${n}.0) * rad;
            acc += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * r / uRes).rgb;
          }
          c = acc / ${n + 1}.0;
        }
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = max(mix(vec3(l), c, uSat), 0.0);
        vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * uVig;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  let mat = make(taps);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
  const quad = new THREE.Mesh(geo, mat); quad.frustumCulled = false;
  const pScene = new THREE.Scene(); pScene.add(quad);
  const pCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  let W = 1, H = 1;
  function build() {
    if (rt) rt.dispose();
    rt = new THREE.WebGLRenderTarget(W, H, { samples, colorSpace: THREE.SRGBColorSpace, type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
    uniforms.tDiffuse.value = rt.texture;
  }
  return {
    uniforms,
    setSize(w, h) { W = Math.max(1, Math.round(w)); H = Math.max(1, Math.round(h)); uniforms.uRes.value.set(W, H); if (enabled) { if (!rt) build(); else rt.setSize(W, H); } },
    configure(on, msaa, nTaps) {
      enabled = on;
      if (nTaps !== taps) { taps = nTaps; mat.dispose(); mat = make(taps); quad.material = mat; }
      if (on && (!rt || samples !== msaa)) { samples = msaa; build(); }
      if (!on && rt) { rt.dispose(); rt = null; }
    },
    get enabled() { return enabled; },
    render(scene, camera) {
      if (!enabled) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
      renderer.setRenderTarget(rt); renderer.render(scene, camera);
      renderer.setRenderTarget(null); renderer.render(pScene, pCam);
    },
  };
}
