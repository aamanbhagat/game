// Barnaby: a giant voxel hermit crab. Built from separate voxel parts so the
// legs, claws and eye stalks can move; the shell on his back changes with size.
import * as THREE from 'three';
import { Vox, meshVox, shade } from './vox.js';
import { hash4, clamp } from './util.js';

const RED = 0xe4572e, RED2 = 0xc8432a, SPOT = 0xf2884a, BELLY = 0xf6c08a, TIP = 0x8f2a1a, CREAM = 0xfbe3c8;
const V = 0.1;

function bodyVox() {
  const v = new Vox(14, 8, 11);
  v.ellipsoid(7, 1.2, 5.5, 6.6, 5.2, 5.2, (x, y, z) => {
    const k = hash4(x, y, z, 3) & 255;
    if (y <= 1) return BELLY;
    if (y >= 4 && k < 40) return SPOT;
    return y === 2 ? RED2 : RED;
  });
  // mouth parts
  v.box(5, 2, 10, 9, 3, 11, 0x9c2f1e); v.set(6, 3, 10, 0xf2b27a); v.set(7, 3, 10, 0xf2b27a);
  return v;
}
function legVox(left) {
  const v = new Vox(8, 7, 2);
  const put = (x, y, c) => v.set(left ? 7 - x : x, y, 0, c) && v.set(left ? 7 - x : x, y, 1, c);
  for (let x = 0; x < 5; x++) put(x, 5 + (x > 2 ? 1 : 0), x === 2 ? SPOT : RED);
  put(5, 6, RED); put(5, 5, RED2); put(6, 4, RED); put(6, 3, RED); put(6, 2, RED2); put(7, 1, RED); put(7, 0, TIP);
  return v;
}
function armVox(big, left) {
  // forward-pointing claw: shoulder at origin, palm at the front, fixed finger below the moving one
  const L = big ? 9 : 6, H = big ? 5 : 3, Wd = big ? 5 : 3;
  const v = new Vox(Wd + 2, H + 3, L + 6);
  const m = (x) => (left ? Wd + 1 - x : x);
  for (let z = 0; z < 4; z++) v.box(m(2) - (left ? 0 : 0), 1, z, m(2) + 1, 3, z + 1, z % 2 ? RED : RED2);
  for (let z = 4; z < L + 2; z++) for (let y = 0; y < H; y++) for (let x = 0; x < Wd; x++) {
    const k = hash4(x, y, z, 9) & 255;
    v.set(m(x + 1), y, z, y === H - 1 && k < 70 ? SPOT : y === 0 ? RED2 : RED);
  }
  for (let z = L + 2; z < L + 6; z++) for (let x = 1; x < Wd; x++) v.set(m(x + 1), 0, z, z === L + 5 ? CREAM : TIP);
  return v;
}
function fingerVox(big, left) {
  const Wd = big ? 5 : 3;
  const v = new Vox(Wd + 2, 2, 6);
  for (let z = 0; z < 6; z++) for (let x = 1; x < Wd; x++) v.set(left ? Wd + 1 - (x + 1) : x + 1, z > 3 ? 0 : 1, z, z === 5 ? CREAM : z > 3 ? TIP : RED);
  return v;
}
function eyeVox() {
  const v = new Vox(3, 7, 3);
  v.box(1, 0, 1, 2, 4, 2, RED); v.box(0, 4, 0, 3, 7, 3, 0xfdfbf5); v.box(1, 5, 2, 2, 7, 3, 0x1c1c22); v.set(0, 6, 2, 0xffffff);
  return v;
}
// --- shells, one per size tier ---
function bucket() {
  const v = new Vox(15, 15, 14), B = 0x3ba3e0, B2 = 0x2f86c4;
  for (let z = 0; z < 14; z++) { const r = 6.2 - z * 0.12; for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) { const d = Math.hypot(x - 7, y - 7); if (d <= r && (d > r - 1.4 || z === 0)) v.set(x, y, z, z === 13 ? 0xffd23f : z === 6 || z === 7 ? 0xffffff : (x + y) % 5 ? B : B2); } }
  for (let a = 0; a <= 12; a++) { const t = (a / 12) * Math.PI; v.set(Math.round(7 + Math.cos(t) * 7), Math.round(7 + Math.sin(t) * 7.2), 8, 0xd9dee5); }
  v.set(7, 11, 6, 0xe8453c); v.set(6, 10, 6, 0xe8453c); v.set(8, 10, 6, 0xe8453c);
  return { v, s: V, pos: [0, 0.32, -0.62], sc: 1 };
}
function spiral(cA, cB, line, gem) {
  const v = new Vox(14, 15, 15);
  v.ellipsoid(7, 7.5, 7.5, 6.6, 7.2, 7.4, (x, y, z) => {
    const dy = y + 0.5 - 7.5, dz = z + 0.5 - 7.5, th = Math.atan2(dy, dz), r = Math.hypot(dy, dz);
    const band = ((th / (Math.PI * 2) + 1) * 1 + r / 2.3) % 2;
    if (gem && (hash4(x, y, z, 5) & 255) < 10 && r > 5.5) return gem;
    return band < 0.18 ? line : band < 1 ? cA : cB;
  });
  return { v, s: V, pos: [0, 0.34, -0.55], sc: 1.05 };
}
function conch() {
  const v = new Vox(14, 14, 17), O = 0xf3a65a, C = 0xfbe3c0, P = 0xf4a3b4;
  for (let z = 0; z < 17; z++) { const r = 6.4 - Math.abs(z - 9) * (z > 9 ? 0.55 : 0.6); for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) { const d = Math.hypot(x - 7, (y - 7) * 1.1); if (d <= r) v.set(x, y, z, z > 13 ? P : (z + Math.round(Math.atan2(y - 7, x - 7) * 2)) % 4 < 2 ? O : C); } }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; v.set(Math.round(7 + Math.cos(a) * 7), Math.round(7 + Math.sin(a) * 6.5), 8, C); v.set(Math.round(7 + Math.cos(a) * 6), Math.round(7 + Math.sin(a) * 5.5), 4, C); }
  v.box(6, 6, 0, 8, 8, 2, 0xd98a45);
  return { v, s: V, pos: [0, 0.3, -0.7], sc: 1.05 };
}
function hutShell() {
  const v = new Vox(14, 15, 13), R = 0xe8453c, W = 0xfaf6ee;
  v.box(1, 0, 1, 13, 8, 12, (x, y, z) => (z === 1 && x > 4 && x < 9 && y < 6 ? 0x2f8fd8 : z === 1 && y > 2 && y < 5 && (x === 2 || x === 11) ? 0x8fd0ec : x % 2 ? R : W));
  for (let k = 0; k < 7; k++) v.box(k, 8 + k, 0, 14 - k, 9 + k, 13, k % 2 ? 0x2f8fd8 : 0x2577b8);
  v.box(6, 13, 6, 8, 15, 8, 0xffd23f);
  return { v, s: V, pos: [0, 0.38, -0.6], sc: 1.1 };
}
function domeShell() {
  const v = new Vox(14, 20, 14);
  for (let y = 0; y < 12; y++) v.cyl(7, 7, 6.6 - y * 0.12, y, y + 1, Math.floor(y / 3) % 2 ? 0xe0433a : 0xf8f4ec);
  v.cyl(7, 7, 6.4, 12, 13, 0x3a3f4b);
  // lantern room: amber glass with straight window bars, so it reads as a lamp, not a face
  v.cyl(7, 7, 4, 13, 17, (x, y, z) => (x === 7 || z === 7 ? 0x3a3f4b : 0xffd77a));
  v.cyl(7, 7, 2.2, 13, 17, 0xffe25a);
  // cupola narrower than the lantern (no overhanging brim), topped by a finial
  for (let y = 17; y < 19; y++) v.cyl(7, 7, 3.6 - (y - 17) * 1.5, y, y + 1, 0xe0433a);
  v.cyl(7, 7, 0.8, 19, 20, 0x3a3f4b);
  return { v, s: V, pos: [0, 0.3, -0.55], sc: 1.05, glow: true };
}
const SHELLS = [bucket, () => spiral(0xf6e2c4, 0xe99ba8, 0xb0705a), conch, hutShell, domeShell, () => spiral(0xf2c14e, 0xd99a2b, 0x8f5a14, 0x3fd0c9)];

export function createCrab() {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const mk = (vox, o = {}) => { const m = new THREE.Mesh(meshVox(vox, V, { ground: false, rows: false, noise: 0.05, ...o }), mat); m.castShadow = true; m.receiveShadow = true; return m; };
  const torso = mk(bodyVox()); torso.position.set(0, 0.12, 0.05); body.add(torso);
  const legs = [];
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    const g = new THREE.Group(), m = mk(legVox(side < 0), { cx: side < 0 ? 8 : 0, cy: 5.5, cz: 1 });
    g.add(m); g.position.set(side * 0.48, 0.55, 0.28 - i * 0.26); g.rotation.y = side * (0.25 - i * 0.25) * (side < 0 ? -1 : 1);
    body.add(g); legs.push({ g, side, i, base: g.rotation.y });
  }
  const claws = [];
  for (const side of [-1, 1]) {
    const big = side > 0, Wd = big ? 5 : 3, L = big ? 9 : 6;
    const arm = new THREE.Group();
    const am = mk(armVox(big, side < 0), { cx: (Wd + 2) / 2, cy: 1.5, cz: 0 });
    arm.add(am);
    const fg = new THREE.Group(); fg.position.set(0, (big ? 4 : 2.5) * V - 0.15 + 0.05, (L + 1) * V);
    const fm = mk(fingerVox(big, side < 0), { cx: (Wd + 2) / 2, cy: 0, cz: 0 }); fg.add(fm); arm.add(fg);
    arm.position.set(side * (big ? 0.5 : 0.46), 0.5, 0.42); arm.rotation.y = -side * 0.35; arm.rotation.x = -0.15;
    body.add(arm); claws.push({ arm, fg, side, big, swipe: 0 });
  }
  const eyes = [];
  for (const side of [-1, 1]) { const e = mk(eyeVox(), { cx: 1.5, cy: 0, cz: 1.5 }); e.position.set(side * 0.18, 0.75, 0.48); body.add(e); eyes.push(e); }
  const shells = SHELLS.map((f) => { const s = f(); const m = mk(s.v, { cx: s.v.w / 2, cy: 0, cz: s.v.d / 2 }); m.position.set(...s.pos); m.scale.setScalar(s.sc); m.visible = false; body.add(m); return m; });
  let tierShown = -1;
  const st = { walk: 0, t: 0, slam: 0, squash: 0, flash: 0 };
  return {
    root, body, mat,
    setTier(t) { if (t === tierShown) return; tierShown = t; shells.forEach((m, i) => { m.visible = i === t; }); },
    swipe(side) { const c = claws[side > 0 ? 1 : 0]; if (c.swipe <= 0) c.swipe = 1; },
    flash() { st.flash = 1; },
    /** speed: 0..1 walking intensity; slamT: 0..1 slam hop progress (or -1) */
    update(dt, speed, slamT, time) {
      st.t += dt; st.walk += dt * (4 + speed * 14);
      const w = st.walk;
      for (const L of legs) {
        const ph = w + L.i * 2.1 + (L.side > 0 ? Math.PI : 0);
        L.g.rotation.z = L.side * (Math.max(0, Math.sin(ph)) * 0.55 * speed + Math.sin(st.t * 2 + L.i) * 0.04);
        L.g.rotation.y = L.base + Math.cos(ph) * 0.35 * speed;
      }
      body.position.y = Math.abs(Math.sin(w * 1.0)) * 0.05 * speed + Math.sin(st.t * 2.2) * 0.012;
      body.rotation.z = Math.sin(w) * 0.05 * speed;
      for (const c of claws) {
        let open = 0.18 + Math.sin(st.t * 1.7 + c.side) * 0.12, reach = 0;
        if (c.swipe > 0) { c.swipe = Math.max(0, c.swipe - dt * 4.5); const k = Math.sin((1 - c.swipe) * Math.PI); reach = k; open = c.swipe > 0.5 ? 0.6 : -0.05; }
        c.arm.rotation.x = -0.15 - reach * 0.5 + Math.sin(w * 0.5) * 0.06 * speed;
        c.arm.rotation.y = -c.side * (0.35 - reach * 0.55);
        c.fg.rotation.x = -open;
      }
      eyes.forEach((e, i) => { e.rotation.z = Math.sin(st.t * 1.3 + i * 2) * 0.12; e.rotation.x = Math.sin(st.t * 0.9 + i) * 0.08 - speed * 0.15; });
      // slam: a crouch, a hop and a squash on landing
      if (slamT >= 0) {
        const up = slamT < 0.2 ? -slamT / 0.2 * 0.12 : slamT < 0.85 ? Math.sin(((slamT - 0.2) / 0.65) * Math.PI) * 0.9 : 0;
        body.position.y += up;
        const sq = slamT < 0.2 ? 1 - slamT * 0.8 : slamT > 0.85 ? 1 - (1 - (slamT - 0.85) / 0.15) * 0.25 : 1.08;
        body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
        for (const c of claws) c.arm.rotation.x = -0.15 - (slamT > 0.2 && slamT < 0.85 ? 0.9 : 0);
      } else body.scale.set(1, 1, 1);
      if (st.flash > 0) { st.flash = Math.max(0, st.flash - dt * 4); mat.emissive.setRGB(st.flash * 0.6, st.flash * 0.55, st.flash * 0.5); }
      else if (mat.emissive.r) mat.emissive.setRGB(0, 0, 0);
    },
  };
}
export { clamp, shade };
