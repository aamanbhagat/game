// Procedural low-poly models, each merged into one vertex-coloured geometry:
// trees, bushes, houses, the fire station and every unit. Models face +X.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const C = new THREE.Color();
function paint(g, hex, shade = 1) {
  if (g.index) g = g.toNonIndexed();
  g.deleteAttribute('uv');
  C.set(hex); const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = C.r * shade; a[i * 3 + 1] = C.g * shade; a[i * 3 + 2] = C.b * shade; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const box = (w, h, d, x, y, z, hex, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(x, y, z); return paint(g, hex); };
const cyl = (rt, rb, h, seg, x, y, z, hex, rx = 0, rz = 0) => { const g = new THREE.CylinderGeometry(rt, rb, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return paint(g, hex); };
const cone = (r, h, seg, x, y, z, hex) => { const g = new THREE.ConeGeometry(r, h, seg, 1, true); g.translate(x, y, z); return paint(g, hex); };
const ico = (r, x, y, z, hex, sx = 1, sy = 1, sz = 1) => { const g = new THREE.IcosahedronGeometry(r, 0); g.scale(sx, sy, sz); g.translate(x, y, z); return paint(g, hex); };
export const merge = (parts) => { const g = mergeGeometries(parts, false); g.computeBoundingSphere(); return g; };
const wheels = (xs, z, r, y = r) => xs.flatMap((x) => [cyl(r, r, 0.07, 8, x, y, z, 0x222428, Math.PI / 2), cyl(r, r, 0.07, 8, x, y, -z, 0x222428, Math.PI / 2)]);

/** A gable roof prism of width w (x), depth d (z), rising h above y0. */
function gable(w, d, h, y0, hex) {
  const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.lineTo(d / 2, 0); s.lineTo(0, h); s.lineTo(-d / 2, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
  g.rotateY(Math.PI / 2); g.translate(-w / 2, y0, 0);
  return paint(g, hex);
}

export function treeGeos() {
  const conifer = merge([cyl(0.05, 0.07, 0.3, 5, 0, 0.15, 0, 0x6b4a2e), cone(0.36, 0.62, 6, 0, 0.55, 0, 0x2f6b34), cone(0.27, 0.5, 6, 0, 0.86, 0, 0x3a7d3c), cone(0.16, 0.34, 6, 0, 1.12, 0, 0x468c45)]);
  const broad = merge([cyl(0.05, 0.07, 0.4, 5, 0, 0.2, 0, 0x6b4a2e), ico(0.34, 0, 0.62, 0, 0x4f8a3a, 1, 0.85, 1), ico(0.22, 0.14, 0.82, 0.06, 0x5d9a43)]);
  const bush = merge([ico(0.2, 0, 0.12, 0, 0x6c8a3c, 1.2, 0.7, 1.1), ico(0.14, 0.13, 0.15, 0.08, 0x7d9b45, 1, 0.8, 1)]);
  const rock = merge([ico(0.26, 0, 0.08, 0, 0x8c877d, 1.2, 0.55, 1), ico(0.15, 0.2, 0.05, 0.1, 0x9b968b, 1, 0.6, 1)]);
  const bale = merge([cyl(0.13, 0.13, 0.24, 8, 0, 0.13, 0, 0xd9b656, Math.PI / 2)]);
  return { conifer, broad, bush, rock, bale };
}

export function houseGeos() {
  // walls: white, so instance colours pick the paint; windows and door stay dark
  const walls = merge([
    box(0.66, 0.4, 0.56, 0, 0.2, 0, 0xffffff),
    box(0.12, 0.22, 0.02, 0.12, 0.11, 0.285, 0x4a3426), box(0.13, 0.11, 0.02, -0.16, 0.24, 0.285, 0x37495a), box(0.13, 0.11, 0.02, 0.12, 0.24, -0.285, 0x37495a), box(0.02, 0.11, 0.13, 0.335, 0.24, 0, 0x37495a), box(0.02, 0.11, 0.13, -0.335, 0.24, 0, 0x37495a),
  ]);
  const roof = merge([gable(0.76, 0.68, 0.28, 0.4, 0xffffff), box(0.08, 0.16, 0.08, -0.18, 0.6, -0.1, 0x9a8d80)]);
  const windows = merge([box(0.11, 0.09, 0.012, -0.16, 0.24, 0.293, 0xffffff), box(0.11, 0.09, 0.012, 0.12, 0.24, -0.293, 0xffffff), box(0.012, 0.09, 0.11, 0.343, 0.24, 0, 0xffffff), box(0.012, 0.09, 0.11, -0.343, 0.24, 0, 0xffffff)]);
  const station = merge([
    box(1.7, 0.62, 1.1, 0, 0.31, 0, 0xd8d2c4), box(1.74, 0.08, 1.14, 0, 0.66, 0, 0x9e3a2c),
    box(0.42, 0.44, 0.02, -0.5, 0.22, 0.56, 0xb8322a), box(0.42, 0.44, 0.02, 0, 0.22, 0.56, 0xb8322a), box(0.42, 0.44, 0.02, 0.5, 0.22, 0.56, 0xb8322a),
    box(0.5, 0.34, 0.5, 0.55, 0.87, -0.2, 0xd8d2c4), box(0.54, 0.06, 0.54, 0.55, 1.06, -0.2, 0x9e3a2c),
    cyl(0.015, 0.015, 1.4, 4, -0.95, 0.7, 0.45, 0xdddddd), box(0.3, 0.18, 0.01, -0.8, 1.3, 0.45, 0xd8442e),
    cyl(0.22, 0.22, 0.5, 10, -1.25, 0.25, -0.3, 0xc9c4b8), cyl(0.24, 0.24, 0.05, 10, -1.25, 0.52, -0.3, 0x9e3a2c),
  ]);
  const hydrant = merge([cyl(0.05, 0.06, 0.2, 6, 0, 0.1, 0, 0xd8382a), cyl(0.06, 0.06, 0.04, 6, 0, 0.21, 0, 0xf0d040), cyl(0.025, 0.025, 0.12, 5, 0, 0.13, 0, 0xd8382a, 0, Math.PI / 2)]);
  const deck = merge([box(1, 0.1, 1, 0, 0, 0, 0x8a8178), box(1, 0.08, 0.05, 0, 0.09, 0.47, 0x6b625a), box(1, 0.08, 0.05, 0, 0.09, -0.47, 0x6b625a)]);
  const rubble = merge([box(0.6, 0.08, 0.5, 0, 0.04, 0, 0x222020), box(0.2, 0.18, 0.15, -0.15, 0.09, 0.1, 0x2a2624, 0.4), box(0.08, 0.3, 0.08, -0.18, 0.15, -0.1, 0x3a3430), box(0.25, 0.06, 0.3, 0.15, 0.1, -0.05, 0x1a1817, 0.7)]);
  return { walls, roof, windows, station, hydrant, deck, rubble };
}

export function unitGeo(type) {
  if (type === 'engine') return merge([
    box(1.0, 0.1, 0.4, 0, 0.13, 0, 0x2a2a2e),
    box(0.3, 0.3, 0.42, 0.34, 0.33, 0, 0xd52b1e), box(0.02, 0.12, 0.36, 0.495, 0.39, 0, 0x9fd2ee), box(0.18, 0.1, 0.43, 0.32, 0.4, 0, 0x9fd2ee),
    box(0.64, 0.33, 0.44, -0.15, 0.345, 0, 0xd52b1e), box(0.65, 0.04, 0.45, -0.15, 0.29, 0, 0xf2f2f2),
    box(0.58, 0.05, 0.08, -0.15, 0.54, 0.12, 0xc9c9c9), box(0.58, 0.05, 0.08, -0.15, 0.54, -0.12, 0xc9c9c9),
    cyl(0.08, 0.08, 0.3, 8, -0.34, 0.6, 0, 0xe8e8e8, Math.PI / 2),
    box(0.06, 0.04, 0.26, 0.36, 0.5, 0, 0xff3b30),
    ...wheels([0.33, -0.12, -0.36], 0.21, 0.09),
  ]);
  if (type === 'crew') {
    const fig = (x, z, shirt) => [box(0.07, 0.13, 0.1, x, 0.065, z, 0x3b3a2e), box(0.1, 0.14, 0.13, x, 0.2, z, shirt), box(0.07, 0.07, 0.07, x, 0.31, z, 0xe2b48c), cyl(0.06, 0.065, 0.04, 8, x, 0.36, z, 0xf2c230)];
    return merge([...fig(0.16, 0, 0xf2c230), ...fig(-0.02, 0.15, 0xe8b820), ...fig(-0.02, -0.15, 0xf2c230), ...fig(-0.2, 0.02, 0xe8b820), box(0.36, 0.02, 0.02, 0.14, 0.2, 0.1, 0x8a6a42, 0.5), box(0.3, 0.02, 0.02, -0.06, 0.2, -0.22, 0x8a6a42, -0.4)]);
  }
  if (type === 'dozer') return merge([
    box(0.72, 0.15, 0.13, 0, 0.08, 0.2, 0x26262a), box(0.72, 0.15, 0.13, 0, 0.08, -0.2, 0x26262a),
    box(0.52, 0.24, 0.34, -0.04, 0.26, 0, 0xf2b705), box(0.26, 0.24, 0.3, -0.12, 0.5, 0, 0xf2b705), box(0.2, 0.14, 0.31, -0.1, 0.52, 0, 0x37495a),
    box(0.06, 0.24, 0.6, 0.46, 0.16, 0, 0x5a5a5e), box(0.22, 0.04, 0.04, 0.34, 0.24, 0.12, 0x5a5a5e), box(0.22, 0.04, 0.04, 0.34, 0.24, -0.12, 0x5a5a5e),
    cyl(0.025, 0.025, 0.22, 6, 0.12, 0.47, 0.1, 0x333333),
  ]);
  if (type === 'heli') {
    const body = new THREE.SphereGeometry(0.3, 8, 6); body.scale(1.5, 0.95, 0.95); body.translate(0.05, 0, 0);
    const glass = new THREE.SphereGeometry(0.2, 8, 6); glass.scale(1, 0.8, 1.05); glass.translate(0.33, 0.06, 0);
    return merge([paint(body, 0xd52b1e), paint(glass, 0x9fd2ee), box(0.7, 0.07, 0.07, -0.6, 0.06, 0, 0xd52b1e), box(0.12, 0.22, 0.03, -0.93, 0.15, 0, 0xf2f2f2), box(0.08, 0.03, 0.26, -0.9, 0.06, 0, 0xf2f2f2),
      box(0.7, 0.03, 0.03, 0.03, -0.3, 0.17, 0x333333), box(0.7, 0.03, 0.03, 0.03, -0.3, -0.17, 0x333333), box(0.03, 0.12, 0.03, 0.2, -0.24, 0.15, 0x333333), box(0.03, 0.12, 0.03, -0.15, -0.24, 0.15, 0x333333), box(0.03, 0.12, 0.03, 0.2, -0.24, -0.15, 0x333333), box(0.03, 0.12, 0.03, -0.15, -0.24, -0.15, 0x333333),
      cyl(0.04, 0.04, 0.08, 6, 0, 0.3, 0, 0x333333), box(0.36, 0.06, 0.06, -0.05, 0.05, 0.3, 0xf2f2f2)]);
  }
  if (type === 'bus') return merge([
    box(1.25, 0.34, 0.42, 0, 0.29, 0, 0xf2c51b), box(1.2, 0.12, 0.43, 0, 0.36, 0, 0x2f3c4a), box(1.26, 0.04, 0.43, 0, 0.47, 0, 0xf6f0d8),
    box(0.02, 0.14, 0.36, 0.63, 0.34, 0, 0x9fd2ee), ...wheels([0.38, -0.38], 0.21, 0.09),
  ]);
  if (type === 'police') return merge([
    box(0.72, 0.15, 0.36, 0, 0.17, 0, 0x2747a8), box(0.72, 0.05, 0.365, 0, 0.27, 0, 0xf2f2f2), box(0.38, 0.13, 0.32, -0.04, 0.35, 0, 0x2f3c4a), box(0.38, 0.03, 0.32, -0.04, 0.43, 0, 0xf2f2f2),
    box(0.06, 0.04, 0.1, -0.04, 0.46, 0.08, 0xff3b30), box(0.06, 0.04, 0.1, -0.04, 0.46, -0.08, 0x2f7bff), ...wheels([0.24, -0.24], 0.19, 0.075),
  ]);
  return merge([box(0.4, 0.4, 0.4, 0, 0.2, 0, 0xff00ff)]);
}
export function rotorGeo() { return merge([box(1.5, 0.015, 0.07, 0, 0, 0, 0x2a2a2e), box(0.07, 0.015, 1.5, 0, 0, 0, 0x2a2a2e)]); }
export function bucketGeo() { return merge([cyl(0.008, 0.008, 0.7, 3, 0, 0.35, 0, 0x222222), cyl(0.13, 0.09, 0.18, 8, 0, -0.04, 0, 0xe86a2a)]); }
export function planeGeo() {
  const body = new THREE.CylinderGeometry(0.2, 0.17, 2.6, 8); body.rotateZ(Math.PI / 2);
  const nose = new THREE.SphereGeometry(0.2, 8, 6); nose.scale(1.6, 1, 1); nose.translate(1.3, 0, 0);
  return merge([paint(body, 0xf2f2f2), paint(nose, 0xd52b1e), box(0.6, 0.05, 3.2, 0.15, 0.12, 0, 0xf2f2f2), box(0.6, 0.06, 0.4, 0.15, 0.12, 1.45, 0xd52b1e), box(0.6, 0.06, 0.4, 0.15, 0.12, -1.45, 0xd52b1e),
    box(0.4, 0.5, 0.05, -1.15, 0.35, 0, 0xd52b1e), box(0.35, 0.04, 1.1, -1.15, 0.1, 0, 0xf2f2f2), box(1.8, 0.06, 0.41, -0.1, 0, 0, 0xd52b1e),
    cyl(0.1, 0.1, 0.5, 8, 0.35, 0.02, 0.75, 0x9a9a9a, 0, Math.PI / 2), cyl(0.1, 0.1, 0.5, 8, 0.35, 0.02, -0.75, 0x9a9a9a, 0, Math.PI / 2), box(0.5, 0.12, 0.3, 0.1, -0.2, 0, 0x6a6a6a)]);
}
