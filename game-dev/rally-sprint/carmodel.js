// Procedural car models: a side profile extruded across the width (with
// wheel arches cut out), a glass cabin, wheels, lights and per-kind details.
// Liveries are painted on canvases. All makes, names and colour schemes are our own.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

export const LIVERIES = [
  { id: 'midnight', name: 'Midnight', base: '#1c3d8c', a: '#f2c230', b: '#ffffff', rim: 0xd9b45a, pat: 'stripes' },
  { id: 'ember', name: 'Ember', base: '#e2562b', a: '#2a1a3e', b: '#ffd27a', rim: 0x2a2a30, pat: 'split' },
  { id: 'glacier', name: 'Glacier', base: '#eef1f4', a: '#22a7c4', b: '#18263c', rim: 0xe8e8ea, pat: 'retro' },
  { id: 'carbon', name: 'Carbon', base: '#202227', a: '#d8283a', b: '#f2f2f2', rim: 0x9aa0a8, pat: 'band' },
  { id: 'moss', name: 'Moss', base: '#355a39', a: '#e9ddb2', b: '#c8452e', rim: 0xe9ddb2, pat: 'retro' },
  { id: 'dune', name: 'Dune', base: '#d9b26a', a: '#3a2a1a', b: '#f4efe4', rim: 0x3a2a1a, pat: 'band' },
  { id: 'violet', name: 'Afterglow', base: '#4a2a7a', a: '#ff8a4a', b: '#ffd0e0', rim: 0xff8a4a, pat: 'split' },
  { id: 'mint', name: 'Mint', base: '#9fe0cc', a: '#1d2a3a', b: '#ffffff', rim: 0x1d2a3a, pat: 'stripes' },
];
// which liveries each car offers, and its door number
export const CAR_LIVERIES = { wren: [0, 1, 2, 7], tarn: [0, 3, 2, 5], corvid: [3, 6, 1, 2], mako: [5, 4, 1, 0] };
const NUMBERS = { wren: '7', tarn: '22', corvid: '9', mako: '44' };

// Kenney's Car Kit models (kit.js), set once models.glb has loaded; null draws our own cars
let KIT = null;
export function useCarKit(k) { KIT = k; }

// side profiles: [u from the nose, v from the ground]; cabins likewise
const KINDS = {
  hatch: { L: 3.9, W: 1.72, H: 1.38, uf: 0.78, wb: 2.42, wr: 0.31,
    body: [[0.06, 0.24], [3.84, 0.24], [3.9, 0.36], [3.9, 0.64], [3.84, 0.93], [3.55, 0.97], [1.35, 0.95], [0.4, 0.83], [0.08, 0.74], [0, 0.56], [0.02, 0.34]],
    cabin: [[1.28, 0.93], [1.98, 1.33], [3.12, 1.36], [3.74, 0.95]], cabinW: 0.84 },
  sedan: { L: 4.35, W: 1.76, H: 1.42, uf: 0.86, wb: 2.56, wr: 0.32,
    body: [[0.06, 0.24], [4.28, 0.24], [4.35, 0.36], [4.35, 0.66], [4.3, 0.96], [3.6, 0.99], [1.45, 0.96], [0.32, 0.86], [0.04, 0.76], [0, 0.5], [0.02, 0.32]],
    cabin: [[1.5, 0.96], [2.16, 1.38], [3.1, 1.4], [3.6, 0.99]], cabinW: 0.86 },
  coupe: { L: 4.25, W: 1.78, H: 1.3, uf: 0.85, wb: 2.5, wr: 0.32,
    body: [[0.06, 0.22], [4.18, 0.22], [4.25, 0.34], [4.25, 0.64], [4.2, 0.9], [4.06, 0.95], [1.55, 0.9], [0.4, 0.79], [0.06, 0.66], [0, 0.46], [0.02, 0.3]],
    cabin: [[1.62, 0.9], [2.32, 1.27], [2.95, 1.29], [4.0, 0.94]], cabinW: 0.82 },
  buggy: { L: 3.7, W: 1.84, H: 1.5, uf: 0.62, wb: 2.5, wr: 0.36, open: true,
    body: [[0.1, 0.36], [3.6, 0.36], [3.7, 0.62], [3.5, 0.86], [2.7, 0.88], [2.5, 0.96], [1.1, 0.82], [0.3, 0.74], [0, 0.56]],
    cabin: null, tubW: 0.72 },
};

function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function sideLivery(K, lv, num, maker) {
  return tex(1024, 384, (g, w, h) => {
    const X = (u) => (u / K.L) * w, Y = (v) => (1 - v / K.H) * h;
    g.fillStyle = lv.base; g.fillRect(0, 0, w, h);
    g.fillStyle = lv.a;
    if (lv.pat === 'stripes') {
      g.fillRect(0, Y(0.72), w, Y(0.62) - Y(0.72)); g.fillStyle = lv.b; g.fillRect(0, Y(0.6), w, Y(0.57) - Y(0.6));
      g.fillStyle = lv.a; g.beginPath(); g.moveTo(X(K.L * 0.55), Y(0.95)); g.quadraticCurveTo(X(K.L * 0.8), Y(0.5), X(K.L), Y(0.4)); g.lineTo(X(K.L), Y(0.62)); g.quadraticCurveTo(X(K.L * 0.82), Y(0.68), X(K.L * 0.65), Y(0.97)); g.fill();
    } else if (lv.pat === 'split') {
      g.beginPath(); g.moveTo(X(K.L * 0.3), Y(1)); g.lineTo(X(K.L * 0.62), Y(0)); g.lineTo(w, Y(0)); g.lineTo(w, Y(1)); g.fill();
      g.fillStyle = lv.b; g.beginPath(); g.moveTo(X(K.L * 0.26), Y(1)); g.lineTo(X(K.L * 0.58), Y(0)); g.lineTo(X(K.L * 0.6), Y(0)); g.lineTo(X(K.L * 0.28), Y(1)); g.fill();
    } else if (lv.pat === 'retro') {
      const cols = [lv.a, lv.b, lv.a];
      cols.forEach((c, i) => { g.fillStyle = c; const o = i * 0.1; g.beginPath(); g.moveTo(X(K.uf + 0.3 + o * K.L), Y(0.24)); g.lineTo(X(K.uf + 0.3 + (o + 0.05) * K.L), Y(0.24)); g.lineTo(X(K.L * (0.5 + o)), Y(1.0)); g.lineTo(X(K.L * (0.45 + o)), Y(1.0)); g.fill(); });
    } else {
      g.fillRect(0, Y(0.8), w, Y(0.44) - Y(0.8)); g.fillStyle = lv.b; g.fillRect(0, Y(0.82), w, 6); g.fillRect(0, Y(0.44), w, 6);
    }
    // dirt along the sills
    const gr = g.createLinearGradient(0, Y(0.5), 0, h); gr.addColorStop(0, 'rgba(90,72,52,0)'); gr.addColorStop(1, 'rgba(90,72,52,0.55)'); g.fillStyle = gr; g.fillRect(0, Y(0.5), w, h - Y(0.5));
    // door number roundel
    const cx = X(K.uf + K.wb * 0.47), cy = Y(0.66), r = h * 0.12;
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(cx, cy, r * 1.25, r, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = lv.a; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#111'; g.font = `italic 900 ${Math.round(r * 1.5)}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(num, cx, cy + 2);
    g.font = `italic 800 ${Math.round(h * 0.06)}px system-ui, sans-serif`; g.fillStyle = lv.b;
    g.fillText('RALLY SPRINT', X(K.L * 0.86), Y(0.5));
    g.fillText(maker.toUpperCase(), X(K.uf + 0.1), Y(0.58));
  });
}
function topLivery(lv, kind) {
  return tex(256, 256, (g, w, h) => {
    g.fillStyle = lv.base; g.fillRect(0, 0, w, h);
    if (kind !== 'band') { g.fillStyle = lv.a; g.fillRect(w * 0.3, 0, w * 0.14, h); g.fillRect(w * 0.56, 0, w * 0.14, h); }
    else { g.fillStyle = lv.a; g.fillRect(w * 0.44, 0, w * 0.12, h); }
  });
}

/**
 * Build a car. def from physics CARS (for wheel positions), envMap for paint.
 * opts.ghost: translucent single-colour version.
 */
export function buildCar(def, liveryIdx = 0, envMap = null, opts = {}) {
  if (KIT) return buildKitCar(def, liveryIdx, envMap, opts);
  const K = KINDS[def.kind];
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const disp = [];
  const own = (x) => { disp.push(x); return x; };
  const a = def.wb * (1 - def.front); // CG to front axle
  const zShift = -a - K.uf + K.L / 2;
  const ghost = !!opts.ghost;
  const ghostMat = ghost ? own(new THREE.MeshBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.3, depthWrite: false })) : null;
  const M = (m) => (ghost ? ghostMat : own(m));
  const toCar = (geo, width) => { geo.rotateY(-Math.PI / 2); geo.translate(width / 2, -def.cgH, -K.L / 2 + zShift); return geo; };

  const ids = CAR_LIVERIES[def.id] || [0, 1, 2, 3];
  let lv = LIVERIES[ids[liveryIdx % ids.length]];
  const sideMat = M(new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.2, envMap, envMapIntensity: 0.9 }));
  const topMat = M(new THREE.MeshStandardMaterial({ roughness: 0.32, metalness: 0.2, envMap, envMapIntensity: 1.0 }));
  const trim = M(new THREE.MeshStandardMaterial({ color: 0x16171b, roughness: 0.6, metalness: 0.1 }));
  const glass = M(new THREE.MeshStandardMaterial({ color: 0x1c2733, roughness: 0.06, metalness: 0.55, envMap, envMapIntensity: 1.6 }));

  // body
  const shape = new THREE.Shape();
  if (K.open) {
    K.body.forEach(([u, v], i) => (i ? shape.lineTo(u, v) : shape.moveTo(u, v)));
  } else {
    const ar = K.wr + 0.07, ur = K.uf + K.wb, by = 0.24;
    const pts = K.body;
    shape.moveTo(pts[0][0], pts[0][1]);
    shape.lineTo(K.uf - ar, by); shape.absarc(K.uf, K.wr, ar, Math.PI, 0, true); shape.lineTo(ur - ar, by);
    shape.absarc(ur, K.wr, ar, Math.PI, 0, true); shape.lineTo(pts[1][0], pts[1][1]);
    for (let i = 2; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();
  const bw = K.open ? K.W * K.tubW : K.W - 0.1;
  const bgeo = own(new THREE.ExtrudeGeometry(shape, { depth: bw, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 8 }));
  // UVs: sides (group 0) map the shape in metres; flip one side so the lettering reads front to back on both
  {
    const uv = bgeo.attributes.uv, p = bgeo.attributes.position, g0 = bgeo.groups[0];
    for (let i = g0.start; i < g0.start + g0.count; i++) { const u = p.getX(i), v = p.getY(i); uv.setXY(i, (p.getZ(i) < bw / 2 ? K.L - u : u) / K.L, v / K.H); }
    for (let i = bgeo.groups[1].start; i < bgeo.groups[1].start + bgeo.groups[1].count; i++) { uv.setXY(i, p.getX(i) / K.L, (p.getZ(i) + 0.05) / (bw + 0.1)); }
  }
  // round the box off: taper the nose and tail in plan, tuck the sills and pull the shoulders in
  {
    const p = bgeo.attributes.position, zc = bw / 2, top = Math.max(...K.body.map((q) => q[1]));
    const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), v = p.getY(i);
      let f = 1 - 0.13 * ss(0.5, 0, u) - 0.08 * ss(K.L - 0.45, K.L, u) - 0.07 * ss(top - 0.25, top, v) - 0.05 * ss(0.36, 0.2, v);
      if (K.open) f = 1 - 0.1 * ss(0.4, 0, u) - 0.06 * ss(0.3, 0.6, v);
      p.setZ(i, zc + (p.getZ(i) - zc) * f);
    }
    toCreasedNormals(bgeo, 1.25);
  }
  toCar(bgeo, bw);
  const bodyMesh = new THREE.Mesh(bgeo, [sideMat, topMat]); bodyMesh.castShadow = true; body.add(bodyMesh);
  // cabin
  if (K.cabin) {
    const cs = new THREE.Shape(); K.cabin.forEach(([u, v], i) => (i ? cs.lineTo(u, v) : cs.moveTo(u, v))); cs.closePath();
    const cw = K.W * K.cabinW;
    const cgeo = own(new THREE.ExtrudeGeometry(cs, { depth: cw, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2, curveSegments: 4 }));
    { const p = cgeo.attributes.position, v0 = K.cabin[0][1], v1 = K.cabin[2][1]; for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (p.getY(i) - v0) / (v1 - v0))); p.setZ(i, cw / 2 + (p.getZ(i) - cw / 2) * (1 - 0.16 * t)); } toCreasedNormals(cgeo, 1.0); }
    toCar(cgeo, cw);
    const cab = new THREE.Mesh(cgeo, glass); cab.castShadow = true; body.add(cab);
    // roof panel and pillars in paint
    const r0 = K.cabin[1], r1 = K.cabin[2];
    const roof = new THREE.Mesh(own(new THREE.BoxGeometry(cw * 0.84 - 0.04, 0.05, r1[0] - r0[0] + 0.05)), topMat);
    roof.position.set(0, (r0[1] + r1[1]) / 2 + 0.035 - def.cgH, (r0[0] + r1[0]) / 2 - K.L / 2 + zShift); body.add(roof);
    const pillar = (u0, v0, u1, v1) => { for (const s of [-1, 1]) { const len = Math.hypot(u1 - u0, v1 - v0), m = new THREE.Mesh(own(new THREE.BoxGeometry(0.06, len, 0.09)), trim); m.position.set(s * (cw / 2 * 0.92 + 0.03), (v0 + v1) / 2 - def.cgH, (u0 + u1) / 2 - K.L / 2 + zShift); m.rotation.x = Math.atan2(u1 - u0, v1 - v0); body.add(m); } };
    pillar(K.cabin[0][0] + 0.02, K.cabin[0][1], r0[0], r0[1]);
    pillar((r0[0] + r1[0]) / 2, K.cabin[0][1] + 0.02, (r0[0] + r1[0]) / 2, r0[1]);
    pillar(r1[0], r1[1], K.cabin[3][0] - 0.02, K.cabin[3][1]);
  }
  const Z = (u) => u - K.L / 2 + zShift, Y = (v) => v - def.cgH;
  const box = (w, h, d, x, y, z, mat, rx = 0) => { const m = new THREE.Mesh(own(new THREE.BoxGeometry(w, h, d)), mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; body.add(m); return m; };
  const cyl = (r, len, x, y, z, mat, axis = 'z', seg = 10) => { const g = own(new THREE.CylinderGeometry(r, r, len, seg)); if (axis === 'z') g.rotateX(Math.PI / 2); else if (axis === 'x') g.rotateZ(Math.PI / 2); const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); body.add(m); return m; };
  const tube = (p0, p1, r, mat) => { const d = new THREE.Vector3().subVectors(p1, p0), m = new THREE.Mesh(own(new THREE.CylinderGeometry(r, r, d.length(), 6)), mat); m.position.copy(p0).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = true; body.add(m); };

  // lights
  const headMat = M(new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff1c8, emissiveIntensity: 0.6, roughness: 0.2 }));
  const tailMat = M(new THREE.MeshStandardMaterial({ color: 0x5a0a0a, emissive: 0xff2a1a, emissiveIntensity: 0.5, roughness: 0.3 }));
  const fb = K.body.find((p) => p[0] < 0.05) || [0, 0.5];
  const headY = Y(K.open ? 0.62 : fb[1] + 0.12), headZ = Z(0.04), tailZ = Z(K.L - 0.02), tailY = Y(K.open ? 0.66 : 0.78);
  for (const s of [-1, 1]) {
    if (def.kind === 'hatch') cyl(0.09, 0.06, s * 0.56, headY, headZ, headMat, 'z', 14);
    else box(0.34, 0.12, 0.05, s * 0.55, headY, headZ, headMat);
    box(K.open ? 0.12 : 0.34, K.open ? 0.1 : 0.16, 0.05, s * (K.open ? 0.48 : 0.58), tailY, tailZ, tailMat);
  }
  if (!K.open) {
    box(0.5, 0.12, 0.03, 0, Y(0.5), Z(K.L + 0.03), M(new THREE.MeshLambertMaterial({ color: 0xf2efe6 }))); // plate
    box(K.W * 0.8, 0.1, 0.12, 0, Y(0.27), Z(K.L - 0.02), trim); // diffuser
    box(K.W * 0.86, 0.1, 0.1, 0, Y(0.28), Z(0.04), trim); // splitter
  }
  box(K.open ? 0.6 : 0.62, 0.12, 0.04, 0, headY - 0.13, headZ + 0.01, trim); // grille
  // light pod for night stages
  const pod = new THREE.Group(); body.add(pod);
  const podMat = M(new THREE.MeshStandardMaterial({ color: 0xfffbe8, emissive: 0xfff4d0, emissiveIntensity: 2.2 }));
  for (const x of [-0.45, -0.15, 0.15, 0.45]) { const c = cyl(0.085, 0.07, x, headY - 0.02, headZ - 0.08, trim, 'z', 12); pod.add(c); const l = cyl(0.07, 0.02, x, headY - 0.02, headZ - 0.12, podMat, 'z', 12); pod.add(l); }
  pod.visible = false;
  // per-kind details
  const flapMat = trim;
  if (def.kind === 'sedan') {
    box(K.W * 0.88, 0.04, 0.32, 0, Y(1.16), Z(4.12), topMat); // wing
    for (const s of [-1, 1]) box(0.05, 0.18, 0.1, s * 0.6, Y(1.06), Z(4.12), trim);
    box(0.5, 0.06, 0.4, 0, Y(0.9), Z(0.95), trim); // bonnet scoop
    box(0.3, 0.05, 0.25, 0, Y(1.43), Z(2.6), trim); // roof vent
  } else if (def.kind === 'coupe') {
    box(K.W * 0.86, 0.035, 0.22, 0, Y(1.0), Z(4.08), topMat);
    for (const s of [-1, 1]) box(0.04, 0.08, 0.08, s * 0.55, Y(0.96), Z(4.08), trim);
    for (const s of [-1, 1]) cyl(0.045, 0.2, s * 0.35, Y(0.3), Z(K.L + 0.04), trim, 'z', 8);
  } else if (def.kind === 'hatch') {
    box(K.W * 0.78, 0.035, 0.22, 0, Y(1.37), Z(3.7), topMat, -0.2); // roof spoiler
  } else if (def.kind === 'buggy') {
    const cage = M(new THREE.MeshStandardMaterial({ color: 0x2a2c31, roughness: 0.4, metalness: 0.6 }));
    const w = K.W * K.tubW / 2 - 0.02, V = (x, v, u) => new THREE.Vector3(x, Y(v), Z(u));
    for (const s of [-1, 1]) {
      tube(V(s * w, 0.82, 1.05), V(s * w * 0.85, 1.48, 1.7), 0.03, cage);
      tube(V(s * w * 0.85, 1.48, 1.7), V(s * w * 0.85, 1.48, 2.6), 0.03, cage);
      tube(V(s * w * 0.85, 1.48, 2.6), V(s * w, 0.88, 3.2), 0.03, cage);
      tube(V(s * w, 0.86, 2.6), V(s * w * 0.85, 1.48, 2.6), 0.03, cage);
      tube(V(s * w, 0.6, 0.05), V(s * w * 1.05, 0.9, -0.12), 0.03, cage); // bull bar
    }
    tube(V(-w * 0.85, 1.48, 1.7), V(w * 0.85, 1.48, 1.7), 0.03, cage); tube(V(-w * 0.85, 1.48, 2.6), V(w * 0.85, 1.48, 2.6), 0.03, cage);
    tube(V(-w * 1.05, 0.9, -0.12), V(w * 1.05, 0.9, -0.12), 0.03, cage);
    box(w * 1.7, 0.04, 0.95, 0, Y(1.51), Z(2.15), topMat);
    box(w * 1.4, 0.08, 0.08, 0, Y(1.56), Z(1.72), headMat); // light bar
    const spare = new THREE.Mesh(own(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 14).rotateX(Math.PI / 2)), M(new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.9 })));
    spare.position.set(0, Y(1.0), Z(3.45)); spare.rotation.x = 0.5; body.add(spare);
    box(0.5, 0.35, 0.5, 0, Y(1.1), Z(2.15), trim); // seat
  }
  // mirrors and mud flaps
  if (K.cabin) for (const s of [-1, 1]) box(0.14, 0.08, 0.1, s * (K.W / 2 + 0.03), Y(K.cabin[0][1] + 0.1), Z(K.cabin[0][0] + 0.25), topMat);
  for (const s of [-1, 1]) for (const u of [K.uf + 0.42, K.uf + K.wb + 0.42]) box(0.26, 0.24, 0.02, s * (def.track / 2), Y(0.2), Z(u), flapMat);

  // wheels
  const tyreMat = M(new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.92 }));
  const rimMat = M(new THREE.MeshStandardMaterial({ color: lv.rim, roughness: 0.32, metalness: 0.75, envMap }));
  const tyreGeo = own(new THREE.CylinderGeometry(def.wr, def.wr, 0.24, 20).rotateZ(Math.PI / 2));
  const rimGeo = own(new THREE.CylinderGeometry(def.wr * 0.62, def.wr * 0.62, 0.25, 12).rotateZ(Math.PI / 2));
  const spokeGeo = own(new THREE.BoxGeometry(0.26, def.wr * 1.15, 0.05));
  const wheels = [];
  for (let i = 0; i < 4; i++) {
    const front = i < 2, left = i % 2 === 0;
    const pivot = new THREE.Group(), spin = new THREE.Group();
    pivot.add(spin); root.add(pivot);
    const t = new THREE.Mesh(tyreGeo, tyreMat), r = new THREE.Mesh(rimGeo, rimMat);
    t.castShadow = true; spin.add(t, r);
    for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(spokeGeo, rimMat); s.rotation.x = (k / 3) * Math.PI; spin.add(s); }
    pivot.position.set((left ? -1 : 1) * def.track / 2, def.wr - def.cgH, front ? -a : def.wb * def.front);
    wheels.push({ pivot, spin, front, left });
  }

  function paint(idx) {
    lv = LIVERIES[ids[idx % ids.length]];
    if (ghost) return;
    for (const m of [sideMat, topMat]) { if (m.map) m.map.dispose(); }
    sideMat.map = sideLivery(K, lv, NUMBERS[def.id] || '1', def.maker); topMat.map = topLivery(lv, lv.pat);
    sideMat.needsUpdate = true; topMat.needsUpdate = true; rimMat.color.set(lv.rim);
  }
  paint(liveryIdx);

  return {
    root, body, wheels, def,
    get livery() { return lv; },
    paint,
    setLights(head, tail, podOn) { if (ghost) return; headMat.emissiveIntensity = head; tailMat.emissiveIntensity = tail; pod.visible = podOn; },
    dispose() { root.removeFromParent(); for (const x of disp) x.dispose && x.dispose(); if (!ghost) { sideMat.map && sideMat.map.dispose(); topMat.map && topMat.map.dispose(); } },
  };
}

/**
 * A Car Kit car refitted to this car's wheelbase and track: the body is scaled so its
 * arches sit over the physics wheels, and each Kenney wheel spins and steers in the same
 * pivot/spin groups as our own cars. The body paint takes the livery's main colour.
 */
function buildKitCar(def, liveryIdx, envMap, opts) {
  const k = KIT.car(def.kind), ghost = !!opts.ghost;
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const disp = [], own = (x) => { disp.push(x); return x; };
  const a = def.wb * (1 - def.front);
  const ids = CAR_LIVERIES[def.id] || [0, 1, 2, 3];
  let lv = LIVERIES[ids[liveryIdx % ids.length]];
  const ghostMat = ghost ? own(new THREE.MeshBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.3, depthWrite: false })) : null;
  const paintMat = ghost ? ghostMat : own(new THREE.MeshStandardMaterial({ map: k.map, roughness: 0.5, metalness: 0.15, envMap, envMapIntensity: 0.7 }));
  if (!ghost) paintShaderFor(paintMat, k.hue, lv.base);
  const wheelMat = ghost ? ghostMat : own(new THREE.MeshStandardMaterial({ map: k.map, roughness: 0.75, metalness: 0.1 }));
  // fit: Kenney cars face +z with their left wheels at +x; ours face -z with the left at -x
  // scaled to our car's length and width, nose where our own car's nose is, tyres on the ground
  const K = KINDS[def.kind];
  if (!k.bodyG.boundingBox) k.bodyG.computeBoundingBox();
  const kb = k.bodyG.boundingBox, s = Math.min(K.L / (kb.max.z - kb.min.z), K.W / (kb.max.x - kb.min.x));
  const nose = -a - K.uf;
  const g = own(k.bodyG.clone());
  g.translate(0, 0, -kb.max.z).scale(s, s, s).rotateY(Math.PI).translate(0, -def.cgH, nose);
  // where the Kenney wheel centres land in the car's frame
  const kw = (key) => { const c = k.wc[key]; return new THREE.Vector3(-c.x * s, c.y * s - def.cgH, nose - (c.z - kb.max.z) * s); };
  const bm = new THREE.Mesh(g, paintMat); bm.castShadow = true; body.add(bm);
  g.computeBoundingBox(); const bb = g.boundingBox;
  // lights: lenses on the nose and tail, plus the night pod
  const headMat = ghost ? ghostMat : own(new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xfff1c8, emissiveIntensity: 0.6, roughness: 0.2 }));
  const tailMat = ghost ? ghostMat : own(new THREE.MeshStandardMaterial({ color: 0x5a0a0a, emissive: 0xff2a1a, emissiveIntensity: 0.5, roughness: 0.3 }));
  const lens = own(new THREE.BoxGeometry(0.26, 0.09, 0.03)), hy = bb.min.y + (bb.max.y - bb.min.y) * 0.42;
  for (const sg of [-1, 1]) {
    const h = new THREE.Mesh(lens, headMat); h.position.set(sg * (bb.max.x - 0.32), hy, bb.min.z - 0.005); body.add(h);
    const t = new THREE.Mesh(lens, tailMat); t.position.set(sg * (bb.max.x - 0.3), hy + 0.06, bb.max.z + 0.005); body.add(t);
  }
  const pod = new THREE.Group(); body.add(pod);
  const podMat = ghost ? ghostMat : own(new THREE.MeshStandardMaterial({ color: 0xfffbe8, emissive: 0xfff4d0, emissiveIntensity: 2.2 }));
  const podG = own(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 10).rotateX(Math.PI / 2));
  for (const x of [-0.45, -0.15, 0.15, 0.45]) { const l = new THREE.Mesh(podG, podMat); l.position.set(x, hy - 0.04, bb.min.z - 0.03); pod.add(l); }
  pod.visible = false;
  // wheels
  const wheels = [], ws = s;
  for (let i = 0; i < 4; i++) {
    const front = i < 2, left = i % 2 === 0;
    const pivot = new THREE.Group(), spin = new THREE.Group(); pivot.add(spin); root.add(pivot);
    const wg = own(k.wheels[(front ? 'front' : 'back') + '-' + (left ? 'left' : 'right')].clone().scale(ws, ws, ws).rotateY(Math.PI));
    const m = new THREE.Mesh(wg, wheelMat); m.castShadow = true; spin.add(m);
    pivot.position.set((left ? -1 : 1) * def.track / 2, def.wr - def.cgH, front ? -a : def.wb * def.front);
    // the wheel sits in the Kenney arch, offset from the physics wheel it follows
    spin.position.copy(kw((front ? 'front' : 'back') + '-' + (left ? 'left' : 'right'))).sub(pivot.position);
    wheels.push({ pivot, spin, front, left });
  }
  return {
    root, body, wheels, def,
    get livery() { return lv; },
    paint(idx) { lv = LIVERIES[ids[idx % ids.length]]; if (!ghost) paintMat.userData.paint.value.set(lv.base); },
    setLights(head, tail, podOn) { if (ghost) return; headMat.emissiveIntensity = head; tailMat.emissiveIntensity = tail; pod.visible = podOn; },
    dispose() { root.removeFromParent(); for (const x of disp) x.dispose && x.dispose(); },
  };
}
function paintShaderFor(m, hue, color) {
  const o = hue === 'g' ? ['g', 'r', 'b'] : ['r', 'g', 'b'];
  m.userData.paint = { value: new THREE.Color(color) };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uPaint = m.userData.paint;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uPaint;')
      .replace('#include <map_fragment>', `#include <map_fragment>
  float pk = smoothstep(${hue === 'g' ? '0.03, 0.12' : '0.16, 0.3'}, diffuseColor.${o[0]} - max(diffuseColor.${o[1]}, diffuseColor.${o[2]}));
  diffuseColor.rgb = mix(diffuseColor.rgb, uPaint * clamp(diffuseColor.${o[0]} / ${hue === 'g' ? '0.42' : '0.8'}, 0.6, 1.25), pk);`);
  };
  m.customProgramCacheKey = () => 'rs-paint-' + hue;
}
