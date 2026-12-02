// Procedural low-poly models for Shadow Protocol, merged per part into
// vertex-coloured geometries: people (with separate limbs to animate), props
// and fittings for each place. Everything faces +X.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const C = new THREE.Color();
export function paint(g, hex) {
  if (g.index) g = g.toNonIndexed();
  if (g.attributes.uv) g.deleteAttribute('uv');
  C.set(hex); const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = C.r; a[i * 3 + 1] = C.g; a[i * 3 + 2] = C.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
export const box = (w, h, d, x, y, z, hex, ry = 0, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); g.translate(x, y, z); return paint(g, hex); };
export const cyl = (rt, rb, h, seg, x, y, z, hex, rx = 0, rz = 0) => { const g = new THREE.CylinderGeometry(rt, rb, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return paint(g, hex); };
const ico = (r, x, y, z, hex, sx = 1, sy = 1, sz = 1, det = 0) => { const g = new THREE.IcosahedronGeometry(r, det); g.scale(sx, sy, sz); g.translate(x, y, z); return paint(g, hex); };
const sph = (r, x, y, z, hex, ws = 8, hs = 6) => { const g = new THREE.SphereGeometry(r, ws, hs); g.translate(x, y, z); return paint(g, hex); };
export const merge = (parts) => { const g = mergeGeometries(parts, false); g.computeBoundingSphere(); return g; };

/** Outfit colours: jacket, trim, trousers, and a hat colour or null. */
export const OUTFIT = {
  agent: { jacket: 0x2a2f3a, trim: 0x2fd3c0, legs: 0x1c1f27, hat: null, skin: 0xd9a77e, hair: 0x1a1412 },
  security: { jacket: 0x22345e, trim: 0xd9b54a, legs: 0x1b2336, hat: 0x1b2742, skin: 0xc9926b, hair: 0x2a1d14 },
  staff: { jacket: 0xf2efe6, trim: 0x1d1d22, legs: 0x1d1d22, hat: null, skin: 0xe0b38f, hair: 0x5a3a22 },
  lab: { jacket: 0xe8f0f2, trim: 0x5fb7d9, legs: 0x3d4656, hat: null, skin: 0xb98663, hair: 0x14100e },
  dock: { jacket: 0xf07a1e, trim: 0xe8e84a, legs: 0x2f3c4f, hat: 0x3a3f46, skin: 0xd1a07a, hair: 0x3a2a1e },
};
/** A person as separate parts so legs and arms can swing. Hips at y=0.5. */
export function personGeos(o) {
  const torso = merge([box(0.26, 0.36, 0.38, 0, 0.72, 0, o.jacket), box(0.27, 0.06, 0.39, 0, 0.56, 0, o.legs), box(0.05, 0.3, 0.12, 0.13, 0.74, 0, o.trim), box(0.22, 0.08, 0.3, 0, 0.92, 0, o.jacket)]);
  const head = merge([sph(0.13, 0, 1.06, 0, o.skin), box(0.2, 0.08, 0.24, -0.02, 1.15, 0, o.hair), ...(o.hat ? [cyl(0.15, 0.15, 0.07, 10, 0, 1.18, 0, o.hat), box(0.12, 0.02, 0.2, 0.1, 1.15, 0, o.hat)] : [])]);
  const leg = merge([box(0.13, 0.48, 0.13, 0, -0.24, 0, o.legs), box(0.2, 0.06, 0.13, 0.04, -0.47, 0, 0x121216)]);
  const arm = merge([box(0.1, 0.4, 0.1, 0, -0.2, 0, o.jacket), box(0.08, 0.08, 0.08, 0, -0.42, 0, o.skin)]);
  return { torso, head, leg, arm };
}
export function buildPerson(geos, mat) {
  const root = new THREE.Group(), body = new THREE.Group();
  const torso = new THREE.Mesh(geos.torso, mat), head = new THREE.Mesh(geos.head, mat);
  const legL = new THREE.Mesh(geos.leg, mat), legR = new THREE.Mesh(geos.leg, mat), armL = new THREE.Mesh(geos.arm, mat), armR = new THREE.Mesh(geos.arm, mat);
  legL.position.set(0, 0.5, 0.08); legR.position.set(0, 0.5, -0.08); armL.position.set(0, 0.9, 0.24); armR.position.set(0, 0.9, -0.24);
  body.add(torso, head, legL, legR, armL, armR); root.add(body);
  for (const m of [torso, head, legL, legR, armL, armR]) m.castShadow = true;
  return { root, body, torso, head, legL, legR, armL, armR };
}

export function propGeos() {
  const g = {};
  g.table = merge([box(0.9, 0.06, 0.8, 0, 0.62, 0, 0x6b4a31), ...[[-0.38, -0.32], [0.38, -0.32], [-0.38, 0.32], [0.38, 0.32]].map(([x, z]) => box(0.06, 0.6, 0.06, x, 0.3, z, 0x4a3322))]);
  g.desk = merge([box(0.92, 0.06, 0.8, 0, 0.62, 0, 0xd7dde2), box(0.86, 0.5, 0.06, 0, 0.32, -0.34, 0xb9c2c9), box(0.06, 0.58, 0.74, 0.42, 0.3, 0, 0xb9c2c9), box(0.06, 0.58, 0.74, -0.42, 0.3, 0, 0xb9c2c9), box(0.08, 0.3, 0.42, 0.1, 0.84, 0, 0x22262c), box(0.16, 0.02, 0.2, 0.1, 0.66, 0, 0x22262c)]);
  g.crate = merge([box(0.86, 0.7, 0.86, 0, 0.35, 0, 0x9a7444), box(0.88, 0.08, 0.88, 0, 0.66, 0, 0x7d5c34), box(0.88, 0.08, 0.88, 0, 0.06, 0, 0x7d5c34), box(0.06, 0.7, 0.88, 0, 0.35, 0, 0x7d5c34, 0.78)]);
  g.pillar = merge([cyl(0.36, 0.4, 0.14, 12, 0, 0.07, 0, 0xd9d2c3), cyl(0.27, 0.3, 1.55, 12, 0, 0.9, 0, 0xe6dfcf), cyl(0.38, 0.3, 0.16, 12, 0, 1.72, 0, 0xd9d2c3), box(0.8, 0.08, 0.8, 0, 1.82, 0, 0xcfc7b5)]);
  g.statue = merge([box(0.62, 0.5, 0.62, 0, 0.25, 0, 0x2e2a26), box(0.66, 0.06, 0.66, 0, 0.52, 0, 0xb89a5a), ico(0.22, 0, 0.82, 0, 0xc9c1b0, 0.8, 1.4, 0.8, 1), sph(0.12, 0, 1.17, 0, 0xc9c1b0, 8, 6)]);
  g.containerStack = merge([box(0.92, 0.9, 0.92, 0, 0.45, 0, 0x3a6b8a), box(0.92, 0.04, 0.92, 0, 0.9, 0, 0x2a5068), box(0.9, 0.7, 0.9, 0, 1.25, 0, 0xa84a32), ...[-0.3, 0, 0.3].map((x) => box(0.03, 0.88, 0.94, x, 0.45, 0, 0x2a5068))]);
  g.curtain = merge(Array.from({ length: 5 }, (_, k) => box(0.18, 1.7, 0.16, -0.36 + k * 0.18, 0.85, Math.sin(k * 1.7) * 0.06, k % 2 ? 0x7a1f2b : 0x8e2733)).concat([box(1, 0.08, 0.12, 0, 1.74, 0, 0xc9a24a)]));
  g.plant = merge([cyl(0.2, 0.16, 0.36, 8, 0, 0.18, 0, 0x5a3b2a), ico(0.34, 0, 0.72, 0, 0x2f6b3a, 1, 1.2, 1, 1), ico(0.22, 0.12, 1.05, 0.06, 0x3d8048, 1, 1.1, 1)]);
  g.crates = merge([box(0.62, 0.62, 0.62, -0.14, 0.31, -0.1, 0x8a6a3e), box(0.5, 0.5, 0.5, 0.18, 0.25, 0.2, 0x9a7a4a), box(0.44, 0.44, 0.44, 0.0, 0.84, -0.05, 0x7d5c34, 0.3)]);
  g.cupboard = merge([box(0.9, 1.7, 0.7, 0, 0.85, 0, 0x5a4636), box(0.02, 1.5, 0.3, 0.36, 0.85, -0.17, 0x6b5442), box(0.02, 1.5, 0.3, 0.36, 0.85, 0.17, 0x6b5442), box(0.04, 0.12, 0.04, 0.38, 0.9, -0.04, 0xc9a24a), box(0.04, 0.12, 0.04, 0.38, 0.9, 0.04, 0xc9a24a)]);
  g.locker = merge([box(0.9, 1.7, 0.7, 0, 0.85, 0, 0x7a8a99), ...[-0.22, 0.22].map((z) => box(0.02, 1.5, 0.4, 0.36, 0.85, z, 0x8d9caa)), box(0.03, 0.2, 0.4, 0.37, 1.45, 0, 0x55606b)]);
  g.lampStand = merge([cyl(0.18, 0.2, 0.05, 10, 0, 0.03, 0, 0x2a2420), cyl(0.025, 0.025, 1.35, 6, 0, 0.7, 0, 0x2a2420)]);
  g.lampShade = merge([cyl(0.16, 0.26, 0.24, 10, 0, 1.42, 0, 0xffe1a8)]);
  g.terminal = merge([box(0.7, 0.75, 0.6, 0, 0.38, 0, 0x2b3038), box(0.72, 0.05, 0.62, 0, 0.77, 0, 0x3a414c), box(0.3, 0.06, 0.4, 0.15, 0.8, 0, 0x1a1d22)]);
  g.screen = (() => { const s = new THREE.PlaneGeometry(0.5, 0.36); s.rotateY(Math.PI / 2); s.rotateZ(-0.35); s.translate(0.05, 1.0, 0); return paint(s, 0xffffff); })();
  g.stand = merge([box(0.5, 0.8, 0.5, 0, 0.4, 0, 0x2a2622), box(0.56, 0.05, 0.56, 0, 0.82, 0, 0xb89a5a)]);
  g.glassCase = merge([box(0.48, 0.42, 0.48, 0, 1.06, 0, 0xbfe3f5)]);
  g.camera = merge([box(0.34, 0.16, 0.16, 0.12, 0, 0, 0xd9dde2), box(0.06, 0.12, 0.12, 0.3, 0, 0, 0x22262c), box(0.06, 0.24, 0.06, -0.06, 0.12, 0, 0x8d949c)]);
  g.keycard = merge([box(0.24, 0.02, 0.16, 0, 0, 0, 0xffffff), box(0.06, 0.025, 0.16, -0.07, 0, 0, 0x22262c)]);
  g.coin = merge([cyl(0.08, 0.08, 0.025, 12, 0, 0, 0, 0xffd23f)]);
  g.briefcase = merge([box(0.36, 0.26, 0.1, 0, 0, 0, 0x6a3a1e), box(0.14, 0.05, 0.04, 0, 0.16, 0, 0x2a1a10), box(0.37, 0.03, 0.11, 0, 0.04, 0, 0xc9a24a)]);
  g.folder = merge([box(0.3, 0.04, 0.24, 0, 0, 0, 0xd9c79a), box(0.2, 0.05, 0.03, 0, 0.005, 0.06, 0xc0392b)]);
  g.uniform = merge([box(0.05, 0.6, 0.42, 0, 0.9, 0, 0xffffff), box(0.04, 0.04, 0.5, 0, 1.22, 0, 0x8d949c), cyl(0.02, 0.02, 1.25, 5, 0, 0.62, -0.25, 0x8d949c), cyl(0.02, 0.02, 1.25, 5, 0, 0.62, 0.25, 0x8d949c), box(0.3, 0.03, 0.5, 0, 0.02, 0, 0x8d949c)]);
  g.grate = merge([box(0.96, 0.04, 0.96, 0, 0.02, 0, 0x3a3f46), ...[-0.3, -0.1, 0.1, 0.3].map((z) => box(0.86, 0.05, 0.05, 0, 0.04, z, 0x5a626c))]);
  g.duct = merge([box(1.0, 0.05, 1.0, 0, 0.62, 0, 0x6b737c), ...[-0.32, -0.1, 0.12, 0.34].map((x) => box(0.06, 0.07, 1.0, x, 0.65, 0, 0x4a525b)), box(1, 0.62, 0.06, 0, 0.31, 0.47, 0x4a525b), box(1, 0.62, 0.06, 0, 0.31, -0.47, 0x4a525b)]);
  g.chandelier = merge([cyl(0.02, 0.02, 0.5, 4, 0, 0.25, 0, 0xc9a24a), cyl(0.36, 0.2, 0.12, 12, 0, 0, 0, 0xc9a24a), ...Array.from({ length: 8 }, (_, k) => sph(0.05, Math.cos(k * 0.785) * 0.34, -0.07, Math.sin(k * 0.785) * 0.34, 0xfff1c8, 6, 4))]);
  g.rack = merge([box(0.8, 1.6, 0.6, 0, 0.8, 0, 0x22262c), ...[0.3, 0.55, 0.8, 1.05, 1.3].map((y) => box(0.02, 0.18, 0.5, 0.41, y, 0, 0x3a414c))]);
  return g;
}
