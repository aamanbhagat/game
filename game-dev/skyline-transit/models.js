// Low-poly miniature models, all built from primitives with vertex colours:
// houses, apartments, rounded glass towers, shops, offices, factories,
// civic halls, trees, stations, cars, buses and trains. Each has a matte part
// and, where it has windows, a glass part drawn with a shiny material.
import * as THREE from 'three';

const C = new THREE.Color();
function paint(geo, hex) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  const n = geo.attributes.position.count, col = new Float32Array(n * 3); C.set(hex);
  for (let i = 0; i < n; i++) { col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (geo.attributes.uv) geo.deleteAttribute('uv');
  return geo;
}
function merge(geos) {
  geos = geos.filter(Boolean);
  if (!geos.length) return null;
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3);
  let o = 0;
  for (const g of geos) { if (!g.attributes.normal) g.computeVertexNormals(); pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); col.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; g.dispose(); }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}
const box = (w, h, d, x, y, z, hex) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), hex);
const cyl = (r, h, x, y, z, hex, seg = 12, r2 = r) => paint(new THREE.CylinderGeometry(r2, r, h, seg).translate(x, y + h / 2, z), hex);
function rounded(w, d, h, r, x, y, z, hex, seg = 3) {
  const s = new THREE.Shape(), hw = w / 2, hd = d / 2;
  s.moveTo(-hw + r, -hd); s.lineTo(hw - r, -hd); s.quadraticCurveTo(hw, -hd, hw, -hd + r); s.lineTo(hw, hd - r); s.quadraticCurveTo(hw, hd, hw - r, hd);
  s.lineTo(-hw + r, hd); s.quadraticCurveTo(-hw, hd, -hw, hd - r); s.lineTo(-hw, -hd + r); s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: seg });
  g.rotateX(-Math.PI / 2); g.translate(x, y, z);
  return paint(g, hex);
}
function gable(w, h, d, x, y, z, hex) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(x, y, z - d / 2);
  return paint(g, hex);
}
const WALL = 0xffffff, ROOF = 0xd2694f, ROOF2 = 0x6f7f96, DARK = 0x3a4252, GREEN = 0x7cc46a, WIN = 0x9fc6e8;

/** Building archetypes by [zone][level]; each { matte, glass, h }. */
export function buildArchetypes() {
  const A = {};
  const add = (key, matte, glass, h) => { A[key] = { matte: merge(matte), glass: glass ? merge(glass) : null, h }; };
  // homes
  add('r1', [box(0.5, 0.32, 0.46, 0, 0, 0.02, WALL), gable(0.58, 0.24, 0.52, 0, 0.32, 0.02, ROOF), box(0.07, 0.14, 0.07, 0.14, 0.42, -0.05, 0xb85a44), box(0.1, 0.17, 0.02, 0, 0, 0.255, 0x8a5a3a), paint(new THREE.IcosahedronGeometry(0.11, 0).translate(-0.3, 0.16, -0.28), GREEN)],
    [box(0.12, 0.1, 0.02, -0.14, 0.14, 0.255, WIN), box(0.12, 0.1, 0.02, 0.14, 0.14, 0.255, WIN)], 0.56);
  add('r2', [box(0.66, 0.62, 0.56, 0, 0, 0, WALL), box(0.7, 0.04, 0.6, 0, 0.62, 0, 0xd9d9d9), box(0.22, 0.12, 0.2, 0.12, 0.66, 0.05, 0xb0b8c2)],
    [0.14, 0.34, 0.5].map((y) => box(0.6, 0.09, 0.57, 0, y, 0, WIN)), 0.78);
  {
    const m = [box(0.72, 1.36, 0.66, 0, 0, 0, WALL), box(0.6, 0.06, 0.56, 0, 1.36, 0, GREEN)];
    for (let k = 0; k < 5; k++) m.push(box(0.78, 0.035, 0.7, 0, 0.22 + k * 0.24, 0, 0xf2f2f2));
    add('r3', m, [box(0.7, 1.3, 0.62, 0, 0.03, 0, WIN)], 1.42);
  }
  {
    const m = [], g = [rounded(0.6, 0.6, 2.5, 0.2, 0, 0, 0, 0xb8d4ea, 2)];
    for (let k = 0; k < 6; k++) m.push(rounded(0.68, 0.68, 0.07, 0.24, 0, 0.2 + k * 0.4, 0, WALL, 2));
    m.push(rounded(0.66, 0.66, 0.08, 0.24, 0, 2.5, 0, WALL, 2), rounded(0.4, 0.4, 0.08, 0.14, 0, 2.58, 0, GREEN, 2));
    add('r4', m, g, 2.66);
  }
  // shops and offices
  add('c1', [box(0.78, 0.3, 0.62, 0, 0, -0.04, WALL), box(0.8, 0.04, 0.66, 0, 0.3, -0.04, 0xe5e5e5), paint(new THREE.BoxGeometry(0.76, 0.03, 0.18).rotateX(0.35).translate(0, 0.25, 0.32), 0xff8a5c), box(0.36, 0.08, 0.02, 0, 0.32, 0.27, 0x2e3a4c)],
    [box(0.62, 0.13, 0.02, 0, 0.06, 0.275, WIN)], 0.36);
  add('c2', [box(0.7, 0.06, 0.7, 0, 0, 0, 0xd8dde3), ...[-0.3, 0.3].flatMap((x) => [-0.3, 0.3].map((z) => box(0.08, 0.9, 0.08, x, 0, z, WALL))), box(0.72, 0.06, 0.72, 0, 0.9, 0, WALL), box(0.2, 0.1, 0.2, -0.12, 0.96, 0.1, 0xb0b8c2)],
    [box(0.62, 0.86, 0.62, 0, 0.04, 0, 0x7fb6dc)], 0.98);
  {
    const m = [box(0.74, 0.08, 0.74, 0, 0, 0, 0xd8dde3), box(0.76, 0.06, 0.76, 0, 1.9, 0, WALL), box(0.3, 0.14, 0.3, 0.1, 1.96, -0.1, 0xb0b8c2)];
    for (const x of [-0.36, -0.12, 0.12, 0.36]) { m.push(box(0.04, 1.9, 0.04, x, 0, 0.36, WALL), box(0.04, 1.9, 0.04, x, 0, -0.36, WALL)); }
    add('c3', m, [box(0.7, 1.86, 0.7, 0, 0.04, 0, 0x6aa8d8)], 2.1);
  }
  {
    const m = [], g = [rounded(0.62, 0.62, 2.4, 0.22, 0, 0, 0, 0x5d9fd6, 2), rounded(0.48, 0.48, 1.0, 0.16, 0, 2.4, 0, 0x6fb0e0, 2)];
    for (let k = 0; k < 4; k++) m.push(rounded(0.68, 0.68, 0.05, 0.24, 0, 0.55 * k + 0.5, 0, WALL, 2));
    m.push(rounded(0.54, 0.54, 0.06, 0.18, 0, 3.4, 0, WALL, 2), cyl(0.02, 0.5, 0, 3.46, 0, 0xdadada, 6));
    add('c4', m, g, 3.96);
  }
  // industry
  {
    const m = [box(0.8, 0.26, 0.66, 0, 0, 0, 0xc9ced6)];
    for (let k = 0; k < 3; k++) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.26, 0); s.lineTo(0, 0.16); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.66, bevelEnabled: false }); g.translate(-0.4 + k * 0.27, 0.26, -0.33); m.push(paint(g, ROOF2)); }
    add('i1', m, null, 0.42);
  }
  add('i2', [box(0.72, 0.42, 0.6, -0.04, 0, 0, 0xd6c6a8), box(0.74, 0.04, 0.62, -0.04, 0.42, 0, 0x9aa3b0), cyl(0.07, 0.9, 0.28, 0, -0.2, 0xd85a4a, 10, 0.06), cyl(0.075, 0.12, 0.28, 0.6, -0.2, 0xffffff, 10)], [box(0.5, 0.1, 0.02, -0.04, 0.2, 0.305, WIN)], 0.9);
  add('i3', [box(0.5, 0.5, 0.7, -0.14, 0, 0, 0xc2cad4), cyl(0.15, 0.8, 0.26, 0, -0.18, 0xe6e6e6, 14), cyl(0.15, 0.8, 0.26, 0, 0.18, 0xe6e6e6, 14), paint(new THREE.SphereGeometry(0.15, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0.26, 0.8, -0.18), 0xd0d0d0), paint(new THREE.SphereGeometry(0.15, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0.26, 0.8, 0.18), 0xd0d0d0)], null, 0.95);
  add('i4', [box(0.8, 0.55, 0.74, 0, 0, 0, 0xbfc5cc), box(0.82, 0.05, 0.76, 0, 0.55, 0, 0x8d97a5), cyl(0.06, 1.2, -0.25, 0.55, -0.22, 0xd85a4a, 10, 0.05), cyl(0.06, 1.2, -0.05, 0.55, -0.22, 0xd85a4a, 10, 0.05), cyl(0.12, 0.3, 0.24, 0.55, 0.18, 0xe0e0e0, 12)], [box(0.7, 0.12, 0.02, 0, 0.26, 0.375, WIN)], 1.75);
  // civic hall
  add('civic', [box(0.82, 0.08, 0.82, 0, 0, 0, 0xe8e2d4), box(0.66, 0.4, 0.56, 0, 0.08, 0, 0xfaf7f0), ...[-0.24, -0.08, 0.08, 0.24].map((x) => cyl(0.035, 0.36, x, 0.08, 0.32, 0xffffff, 8)), box(0.7, 0.05, 0.7, 0, 0.48, 0.02, 0xeae4d6), paint(new THREE.SphereGeometry(0.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.53, 0), 0x67b0a6), cyl(0.012, 0.18, 0, 0.72, 0, 0xffd25a, 6)], null, 0.9);
  return A;
}

export function treeGeos() {
  const t1 = merge([cyl(0.035, 0.16, 0, 0, 0, 0x8a6a4a, 5), paint(new THREE.IcosahedronGeometry(0.17, 0).translate(0, 0.27, 0), 0x6dbb5a)]);
  const t2 = merge([cyl(0.03, 0.12, 0, 0, 0, 0x8a6a4a, 5), paint(new THREE.ConeGeometry(0.14, 0.42, 6).translate(0, 0.32, 0), 0x4f9e5a)]);
  const t3 = merge([cyl(0.03, 0.14, 0, 0, 0, 0x8a6a4a, 5), paint(new THREE.IcosahedronGeometry(0.13, 0).scale(1, 1.3, 1).translate(0, 0.28, 0), 0x8fcf6a)]);
  return [t1, t2, t3];
}
export function stationGeos() {
  return {
    rail: { matte: merge([box(0.9, 0.08, 0.36, 0, 0, 0, 0xcfd4da), ...[-0.35, 0.35].map((x) => box(0.04, 0.28, 0.04, x, 0.08, 0, 0xe8e8e8)), box(0.96, 0.04, 0.42, 0, 0.36, 0, 0xffffff), box(0.96, 0.04, 0.06, 0, 0.36, 0.2, 0xffffff)]), accent: merge([box(0.96, 0.05, 0.05, 0, 0.4, 0.2, 0xffffff)]) },
    metro: { matte: merge([box(0.38, 0.05, 0.38, 0, 0, 0, 0xd0d4da), box(0.04, 0.34, 0.04, 0.17, 0.05, 0.17, 0xffffff)]), glass: merge([box(0.34, 0.26, 0.3, 0, 0.05, -0.02, 0x8fc0e0)]), accent: merge([box(0.12, 0.12, 0.03, 0.17, 0.4, 0.17, 0xffffff)]) },
    mono: { matte: merge([cyl(0.05, 1.3, -0.3, 0, 0, 0xe6e6e6, 8), cyl(0.05, 1.3, 0.3, 0, 0, 0xe6e6e6, 8), box(0.9, 0.08, 0.5, 0, 1.3, 0, 0xd8dde2), box(0.96, 0.04, 0.56, 0, 1.62, 0, 0xffffff), ...[-0.4, 0.4].map((x) => box(0.04, 0.24, 0.04, x, 1.38, 0.22, 0xffffff))]), accent: merge([box(0.96, 0.05, 0.05, 0, 1.66, 0.26, 0xffffff)]) },
    bus: { matte: merge([box(0.03, 0.2, 0.03, -0.1, 0, 0, 0xe0e0e0), box(0.03, 0.2, 0.03, 0.1, 0, 0, 0xe0e0e0)]), accent: merge([box(0.26, 0.03, 0.12, 0, 0.2, 0, 0xffffff)]) },
  };
}
export function vehicleGeos() {
  return {
    car: merge([box(0.14, 0.06, 0.26, 0, 0.02, 0, 0xffffff), box(0.12, 0.05, 0.13, 0, 0.08, -0.01, 0xe8eef4), box(0.11, 0.035, 0.02, 0, 0.09, 0.055, 0x334455)]),
    bus: merge([box(0.17, 0.13, 0.44, 0, 0.02, 0, 0xffffff), box(0.172, 0.04, 0.4, 0, 0.09, 0, 0x2a3a4a)]),
    train: merge([box(0.22, 0.15, 0.62, 0, 0.04, 0, 0xffffff), box(0.224, 0.04, 0.56, 0, 0.12, 0, 0x2a3a4a), box(0.18, 0.02, 0.58, 0, 0.19, 0, 0xdfe5ea)]),
    mono: merge([rounded(0.22, 0.72, 0.18, 0.08, 0, 0, 0, 0xffffff, 3), rounded(0.226, 0.6, 0.05, 0.08, 0, 0.09, 0, 0x2a3a4a, 3)]),
  };
}
