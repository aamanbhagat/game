// Seeded dive-site generation. A site is a bowl of seabed around the boat that slopes
// away along a dive axis into deeper water, with wrecks, rock formations, hidden places,
// valuables and creature spawns placed by a seeded generator. Collision uses the terrain
// heightfield plus sphere, capsule and box colliders kept in a coarse grid.
import * as THREE from 'three';
import { rng, noise2, clamp, lerp, sstep, hash4, TAU } from './util.js';
import { Kit, ITEMS, buildShip, buildShipDebris, buildFreighterBow, buildFreighterStern, buildContainer, buildPlane, buildWingDebris, buildRuins } from './models.js';

export const ZONES = [
  { name: 'Sunlit', to: 30 }, { name: 'Twilight', to: 60 }, { name: 'Midnight', to: 90 }, { name: 'Abyss', to: 1e9 },
];
export const RATING = [30, 60, 90, 150];
export const zoneOf = (d) => ZONES.findIndex((z) => d < z.to);

const DEFS = [
  { name: 'Marigold Reef', floor: [10, 34], R: 92, wrecks: ['ship'], specials: ['garden', 'arch'], blurb: 'A shallow reef and an old sailing ship. Sunlit and gentle.' },
  { name: 'Ironside Shelf', floor: [15, 56], R: 102, wrecks: ['freighter', 'plane'], specials: ['cavern', 'arch'], blurb: 'A broken freighter, a lost plane and a glowing cave.' },
  { name: "Gull's Drop", floor: [19, 82], R: 108, wrecks: ['plane', 'ruins'], specials: ['cavern', 'garden'], blurb: 'A long slope past drowned ruins into the dark.' },
  { name: 'Lantern Trench', floor: [24, 70], trench: 128, R: 112, wrecks: ['ruins', 'ship'], specials: ['cavern', 'arch'], blurb: 'A trench so deep the light gives out. Something lives there.' },
];
const ADJ = ['Saltglass', "Widow's", 'Coldwater', 'Hollow', 'Brinefall', "Mariner's", 'Driftwood', 'Silent', 'Tidewrack', 'Greywater', 'Lamplit', 'Sunken'];
const NOUN = ['Deep', 'Shoal', 'Basin', 'Shelf', 'Reach', 'Rift', 'Bank', 'Hollows', 'Sound', 'Narrows'];
export function siteDef(i) {
  if (i < DEFS.length) return DEFS[i];
  const r = rng(hash4(i, 9071)), wk = ['ship', 'freighter', 'plane', 'ruins'], sp = ['cavern', 'garden', 'arch'];
  const w1 = r.pick(wk), w2 = r.pick(wk.filter((w) => w !== w1)), s1 = r.pick(sp), s2 = r.pick(sp.filter((s) => s !== s1));
  const trench = r() < 0.55 ? 110 + Math.round(r() * 30) : 0;
  return { name: `${r.pick(ADJ)} ${r.pick(NOUN)}`, floor: [18 + Math.round(r() * 10), trench ? 60 + Math.round(r() * 15) : 75 + Math.round(r() * 30)], trench, R: 105 + Math.round(r() * 12), wrecks: [w1, w2], specials: [s1, s2], blurb: 'Uncharted water. Bring a deep rating and spare flares.' };
}
const WRECK_NAMES = { ship: ['The Marigold', 'The Stormpetrel', 'The Hesper', 'The Blue Wren'], freighter: ['Ironside', 'Northern Duty', 'Calla Maru', 'Port Benedict'], plane: ['The Grey Gull', 'Flight Seven', 'The Albatross', 'Kestrel Two'], ruins: ['Drowned Terrace', 'Stair of Tides', 'The Pale Court', 'Moon Steps'] };
const SPECIAL_NAMES = { cavern: 'Glowing Cavern', garden: 'Sunken Garden', arch: 'Eel Arch', trench: 'The Trench', vent: 'Bubble Vent' };

// ------------------------------------------------------------------ SDF primitives
const _d = new THREE.Vector3(), _n = new THREE.Vector3();
function colDist(c, x, y, z, nOut) {
  if (c.t === 0) {
    const dx = x - c.x, dy = y - c.y, dz = z - c.z, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
    if (nOut) nOut.set(dx / l, dy / l, dz / l);
    return l - c.r;
  }
  if (c.t === 1) {
    const bx = c.bx - c.ax, by = c.by - c.ay, bz = c.bz - c.az, px = x - c.ax, py = y - c.ay, pz = z - c.az;
    const t = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz || 1), 0, 1);
    const dx = px - bx * t, dy = py - by * t, dz = pz - bz * t, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
    if (nOut) nOut.set(dx / l, dy / l, dz / l);
    return l - c.r;
  }
  const px = x - c.x, py = y - c.y, pz = z - c.z;
  const qx = px * c.m[0] + py * c.m[1] + pz * c.m[2], qy = px * c.m[3] + py * c.m[4] + pz * c.m[5], qz = px * c.m[6] + py * c.m[7] + pz * c.m[8];
  const ox = Math.abs(qx) - c.hx, oy = Math.abs(qy) - c.hy, oz = Math.abs(qz) - c.hz;
  if (ox > 0 || oy > 0 || oz > 0) {
    const ex = Math.max(ox, 0) * Math.sign(qx), ey = Math.max(oy, 0) * Math.sign(qy), ez = Math.max(oz, 0) * Math.sign(qz), l = Math.sqrt(ex * ex + ey * ey + ez * ez) || 1e-6;
    if (nOut) nOut.set((ex * c.m[0] + ey * c.m[3] + ez * c.m[6]) / l, (ex * c.m[1] + ey * c.m[4] + ez * c.m[7]) / l, (ex * c.m[2] + ey * c.m[5] + ez * c.m[8]) / l);
    return l;
  }
  let ax = 0, v = ox; if (oy > v) { ax = 1; v = oy; } if (oz > v) { ax = 2; v = oz; }
  if (nOut) { const s = Math.sign([qx, qy, qz][ax]) || 1; nOut.set(c.m[ax * 3] * s, c.m[ax * 3 + 1] * s, c.m[ax * 3 + 2] * s); }
  return v;
}
function packCol(c) {
  if (c.t === 0) return { t: 0, x: c.c.x, y: c.c.y, z: c.c.z, r: c.r, minx: c.c.x - c.r, maxx: c.c.x + c.r, minz: c.c.z - c.r, maxz: c.c.z + c.r };
  if (c.t === 1) return { t: 1, ax: c.a.x, ay: c.a.y, az: c.a.z, bx: c.b.x, by: c.b.y, bz: c.b.z, r: c.r, minx: Math.min(c.a.x, c.b.x) - c.r, maxx: Math.max(c.a.x, c.b.x) + c.r, minz: Math.min(c.a.z, c.b.z) - c.r, maxz: Math.max(c.a.z, c.b.z) + c.r };
  const M = new THREE.Matrix4().makeRotationFromQuaternion(c.q).elements; // columns are the local axes
  const m = [M[0], M[1], M[2], M[4], M[5], M[6], M[8], M[9], M[10]];
  const ext = Math.sqrt(c.h.x * c.h.x + c.h.y * c.h.y + c.h.z * c.h.z);
  return { t: 2, x: c.c.x, y: c.c.y, z: c.c.z, hx: c.h.x, hy: c.h.y, hz: c.h.z, m, minx: c.c.x - ext, maxx: c.c.x + ext, minz: c.c.z - ext, maxz: c.c.z + ext };
}

// ------------------------------------------------------------------ the generator
export function generateSite(index, baseSeed) {
  const def = siteDef(index), seed = hash4(baseSeed | 0, index, 31337), r = rng(seed), n = noise2(seed ^ 0x9e37);
  const R = def.R, f0 = def.floor[0], f1 = def.floor[1];
  const ang = r() * TAU, ax = Math.cos(ang), az = Math.sin(ang);
  const cx = ax * R * 0.55, cz = az * R * 0.55;
  const toW = (along, lat) => [ax * along - az * lat, az * along + ax * lat];
  const alongOf = (x, z) => x * ax + z * az, latOf = (x, z) => -x * az + z * ax;
  const trenchAt = def.trench ? R * 1.05 : 0, trPh = r() * TAU;
  const trD = (x, z) => alongOf(x, z) - trenchAt - 9 * Math.sin(latOf(x, z) * 0.035 + trPh);

  function baseH(x, z) {
    const al = alongOf(x, z), la = latOf(x, z);
    const t = clamp((al + 12) / (R * 1.45), 0, 1);
    let depth = lerp(f0, f1, Math.pow(t, 1.1)) + Math.sin(al * 0.07 + n(la * 0.02, 3) * 3) * 1.2;
    depth -= sstep(-8, -42, al) * (depth - 4.5);
    let y = -depth + n.fbm(x * 0.028, z * 0.028, 4) * 3.4 + (n.ridge(x * 0.011 + 7, z * 0.011, 3) - 0.6) * 5;
    if (def.trench) { const p = 1 - sstep(6, 19, Math.abs(trD(x, z))); if (p > 0) y = lerp(y, -def.trench + n.fbm(x * 0.05, z * 0.05, 2) * 3, p); }
    const rr = Math.hypot(x - cx, z - cz);
    y = lerp(y, Math.max(y, -6 + n(x * 0.04, z * 0.04) * 4), sstep(R * 0.86, R * 1.14, rr));
    return y;
  }

  // --- features: wrecks first (the first one close to the boat), then specials, then small spots
  const feats = [];
  const freeAt = (x, z, rad) => Math.hypot(x, z) > 26 + rad && Math.hypot(x - cx, z - cz) < R * 0.8 - rad * 0.5 && !feats.some((f) => Math.hypot(f.x - x, f.z - z) < f.r + rad + 10) && (!def.trench || Math.abs(trD(x, z)) > 24 + rad);
  function place(kind, rad, alongRange, latRange) {
    for (let tries = 0; tries < 80; tries++) {
      const k = tries / 80, al = r.range(alongRange[0] - k * 20, alongRange[1] + k * 30), la = r.range(-latRange - k * 30, latRange + k * 30);
      const [x, z] = toW(al, la);
      if (!freeAt(x, z, rad)) continue;
      const f = { kind, x, z, r: rad, yaw: r() * TAU, bed: baseH(x, z) };
      feats.push(f); return f;
    }
    return null;
  }
  const W_RAD = { ship: 13, freighter: 22, plane: 12, ruins: 11 }, S_RAD = { cavern: 11, garden: 12, arch: 7 };
  def.wrecks.forEach((w, i) => { const f = place(w, W_RAD[w], i === 0 ? [32, 46] : [R * 0.55, R * 1.05], i === 0 ? 10 : 45); if (f) f.name = WRECK_NAMES[w][index % 4]; });
  def.specials.forEach((s) => { const f = place(s, S_RAD[s], [R * 0.4, R * 1.15], 55); if (f) f.name = SPECIAL_NAMES[s]; });
  const buoys = [];
  for (let i = 0; i < (index >= 2 ? 2 : 1); i++) { const f = place('buoy', 3, i === 0 ? [R * 0.55, R * 0.75] : [R * 0.95, R * 1.2], 30); if (f) buoys.push(f); }
  const eelRocks = []; for (let i = 0; i < 2 + (index > 0 ? 1 : 0); i++) { const f = place('eelrock', 4, [20, R * 1.2], 60); if (f) eelRocks.push(f); }
  const vents = []; for (let i = 0; i < 3; i++) { const f = place('vent', 2.5, [R * 0.3, R * 1.25], 60); if (f) vents.push(f); }

  function height(x, z) {
    let y = baseH(x, z);
    for (const f of feats) {
      const d = Math.hypot(x - f.x, z - f.z);
      if (d > f.r * 1.6) continue;
      const w = sstep(f.r * 1.6, f.r * 0.75, d);
      if (f.kind === 'garden') y = lerp(y, f.bed - 2.6 * Math.max(0, 1 - (d / f.r) ** 2) + n(x * 0.3, z * 0.3) * 0.2, w);
      else if (f.kind === 'vent') y = lerp(y, f.bed + 1.4 * Math.max(0, 1 - d / 2.5), w);
      else y = lerp(y, f.bed + n(x * 0.2, z * 0.2) * 0.25, w);
    }
    return y;
  }

  // --- terrain grid
  const S = 2 * (R + 42), N = Math.round(S / 2.2), x0 = cx - S / 2, z0 = cz - S / 2, cs = S / N;
  const H = new Float32Array((N + 1) * (N + 1));
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) H[j * (N + 1) + i] = height(x0 + i * cs, z0 + j * cs);
  function heightAt(x, z) {
    const gx = clamp((x - x0) / cs, 0, N - 1e-4), gz = clamp((z - z0) / cs, 0, N - 1e-4), i = gx | 0, j = gz | 0, fx = gx - i, fz = gz - j, o = j * (N + 1) + i;
    const h00 = H[o], h10 = H[o + 1], h01 = H[o + N + 1], h11 = H[o + N + 2];
    return fz > fx ? h00 + (h11 - h01) * fx + (h01 - h00) * fz : h00 + (h10 - h00) * fx + (h11 - h10) * fz;
  }
  function normalAt(x, z, out = new THREE.Vector3()) { const e = 0.8; return out.set(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)).normalize(); }

  // --- build features: kits (merged geometry per feature), colliders, anchors
  const kits = [], rocks = [], crystals = [], glowSpots = [], pockets = [], sails = [], eels = [], clams = [];
  const rawItems = [];
  const M4 = (x, y, z, yaw, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, yaw, rz, 'YXZ')), new THREE.Vector3(1, 1, 1));
  const groundY = (x, z) => heightAt(x, z);
  const rock = (x, y, z, s, sy = s, col = true, tint = 0) => { rocks.push({ x, y, z, s, sy, ry: r() * TAU, tint }); };
  for (const f of feats) {
    const k = new Kit(), mk = k.mark(), fr = rng(seed + feats.indexOf(f) * 101);
    f.kit = k;
    if (f.kind === 'ship') {
      const info = buildShip(k, seed);
      const M = M4(f.x, f.bed - 0.9, f.z, f.yaw, 0.04, -0.27); k.transform(mk, M);
      for (const [lx, ly, lz, w, h] of info.sail) sails.push({ m: M.clone().multiply(new THREE.Matrix4().makeTranslation(lx, ly, lz)), w, h, seed: fr.int(1, 999) });
      const side = new THREE.Vector3(Math.cos(f.yaw), 0, -Math.sin(f.yaw)), fwd = new THREE.Vector3(Math.sin(f.yaw), 0, Math.cos(f.yaw));
      const dx = f.x + side.x * 7 + fwd.x * 2, dz = f.z + side.z * 7 + fwd.z * 2; buildShipDebris(k, [dx, groundY(dx, dz), dz], fr);
      const hx = f.x + fwd.x * 15 - side.x * 3, hz = f.z + fwd.z * 15 - side.z * 3; rawItems.push({ kind: 'figurehead', x: hx, y: groundY(hx, hz) + 0.05, z: hz, settle: true });
      const gx = f.x - side.x * 5.5, gz = f.z - side.z * 5.5; rawItems.push({ kind: 'gem', x: gx, y: 0, z: gz, settle: true });
    } else if (f.kind === 'freighter') {
      buildFreighterBow(k, seed);
      k.transform(mk, M4(f.x, f.bed - 0.6, f.z, f.yaw, -0.05, 0.08));
      const fwd = new THREE.Vector3(Math.sin(f.yaw), 0, Math.cos(f.yaw)), side = new THREE.Vector3(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
      const m2 = k.mark(); buildFreighterStern(k, seed);
      const sx = f.x - fwd.x * 5 + side.x * 3, sz = f.z - fwd.z * 5 + side.z * 3;
      k.transform(m2, M4(sx, f.bed - 1.4, sz, f.yaw + 0.45, 0.06, 0.32));
      for (let i = 0; i < 3; i++) {
        const m3 = k.mark(), a = f.yaw + 1.2 + i * 1.1, d = 13 + i * 2.5, px = f.x + fwd.x * 6 + Math.cos(a) * d, pz = f.z + fwd.z * 6 + Math.sin(a) * d;
        buildContainer(k, [0xa8432e, 0x2f62a5, 0x3d8455][i], i === 0);
        const Mc = M4(px, groundY(px, pz) - 0.3, pz, fr() * TAU, 0, (fr() - 0.5) * 0.3); k.transform(m3, Mc);
        if (i === 0) { const v = new THREE.Vector3(0, 0.3, 3.9).applyMatrix4(Mc); rawItems.push({ kind: 'chest', x: v.x, y: 0, z: v.z, settle: true }); }
      }
    } else if (f.kind === 'plane') {
      buildPlane(k, seed);
      k.transform(mk, M4(f.x, f.bed - 0.35, f.z, f.yaw, 0.05, 0.1));
      const a = f.yaw - 1.4, px = f.x + Math.sin(a) * 9, pz = f.z + Math.cos(a) * 9; buildWingDebris(k, [px, groundY(px, pz), pz]);
    } else if (f.kind === 'ruins') {
      buildRuins(k, seed);
      k.transform(mk, M4(f.x, f.bed - 0.3, f.z, f.yaw, 0.03, -0.02));
    } else if (f.kind === 'cavern') {
      // a dome of boulders with an entrance, crystals and glow plants inside and an air pocket at the top
      const Rc = 9, ent = Math.atan2(-f.z, -f.x) + (fr() - 0.5) * 0.8; f.Rc = Rc; f.cy = f.bed;
      for (let e = 0; e < 5; e++) {
        const el = (e / 5) * 1.32 + 0.1, ringR = Math.cos(el) * Rc, y = f.bed + Math.sin(el) * Rc * 0.82, cnt = Math.max(4, Math.round((TAU * ringR) / 3.6));
        for (let i = 0; i < cnt; i++) {
          const a = (i / cnt) * TAU + e * 0.4, da = Math.atan2(Math.sin(a - ent), Math.cos(a - ent));
          if (Math.abs(da) < 0.42 && e < 2) continue;
          rock(f.x + Math.cos(a) * ringR, y, f.z + Math.sin(a) * ringR, 2.6 + fr() * 0.5, undefined, true, 1);
        }
      }
      const capY = f.bed + Rc * 0.82 + 1.0; rock(f.x, capY, f.z, 3.4, undefined, true, 1);
      pockets.push({ x: f.x, y: capY - 3.4 * 0.92 - 0.35, z: f.z, r: 2.4, air: 1, name: 'cavern' });
      for (let i = 0; i < 22; i++) { const a = fr() * TAU, d = 1.5 + fr() * 5.5; crystals.push({ x: f.x + Math.cos(a) * d, z: f.z + Math.sin(a) * d, s: 0.7 + fr() * 1.3, c: fr() < 0.5 ? 0x46e0ff : 0x9a6bff }); }
      for (let i = 0; i < 24; i++) { const a = fr() * TAU, d = 1 + fr() * 6.5; glowSpots.push({ x: f.x + Math.cos(a) * d, z: f.z + Math.sin(a) * d, s: 0.4 + fr() * 0.7, c: fr() < 0.6 ? 0x34f0c8 : 0x60a0ff }); }
      rawItems.push({ kind: 'gem', x: f.x + 2, y: 0, z: f.z - 1.5, settle: true }, { kind: 'gem', x: f.x - 2.5, y: 0, z: f.z + 1, settle: true }, { kind: 'idol', x: f.x, y: 0, z: f.z + 3, settle: true }, { kind: 'chest', x: f.x - 1, y: 0, z: f.z - 3.5, settle: true });
      f.entrance = ent;
    } else if (f.kind === 'garden') {
      const ent = fr() * TAU; f.entrance = ent;
      for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, da = Math.atan2(Math.sin(a - ent), Math.cos(a - ent)); if (Math.abs(da) < 0.3) continue; const rr = f.r + fr() * 1.5, s = 2.2 + fr() * 1.6; rock(f.x + Math.cos(a) * rr, f.bed + s * 0.3, f.z + Math.sin(a) * rr, s, s * (0.9 + fr() * 0.6)); }
      for (let i = 0; i < 3; i++) { const a = fr() * TAU, d = 2 + fr() * 6, x = f.x + Math.cos(a) * d, z = f.z + Math.sin(a) * d; clams.push({ x, z, yaw: fr() * TAU }); rawItems.push({ kind: 'pearl', x, y: 0, z, settle: true, lift: 0.18 }); }
      for (let i = 0; i < 26; i++) { const a = fr() * TAU, d = fr() * (f.r - 1); glowSpots.push({ x: f.x + Math.cos(a) * d, z: f.z + Math.sin(a) * d, s: 0.3 + fr() * 0.5, c: [0xff6ad0, 0x46f0c0, 0xffd04a][i % 3] }); }
      rawItems.push({ kind: 'gem', x: f.x + 1, y: 0, z: f.z + 1, settle: true });
    } else if (f.kind === 'arch') {
      for (let i = 0; i <= 9; i++) { const t = i / 9, a = f.yaw, along = (t - 0.5) * 12, h = Math.sin(t * Math.PI) * 7; const x = f.x + Math.cos(a) * along, z = f.z + Math.sin(a) * along; rock(x, f.bed + h + 0.5, z, 2.1 + fr() * 0.4, 1.8 + fr() * 0.4); }
      const ex = f.x + Math.cos(f.yaw) * 6.4, ez = f.z + Math.sin(f.yaw) * 6.4;
      eels.push({ x: ex, y: f.bed + 1.2, z: ez, dx: -Math.sin(f.yaw), dy: 0, dz: Math.cos(f.yaw) });
      rawItems.push({ kind: 'compass', x: f.x, y: 0, z: f.z, settle: true });
    } else if (f.kind === 'eelrock') {
      const s = 2.4 + fr();
      rock(f.x, f.bed + s * 0.4, f.z, s, s * 0.8); rock(f.x + s * 0.9, f.bed + s * 0.2, f.z + s * 0.3, s * 0.7); rock(f.x - s * 0.6, f.bed + s * 0.2, f.z - s * 0.7, s * 0.6);
      const a = fr() * TAU; f.yaw = a;
      eels.push({ x: f.x + Math.cos(a) * s * 0.85, y: f.bed + s * 0.45, z: f.z + Math.sin(a) * s * 0.85, dx: Math.cos(a), dy: 0.1, dz: Math.sin(a) });
      if (fr() < 0.7) { const ix = f.x + Math.cos(a) * (s + 1.6), iz = f.z + Math.sin(a) * (s + 1.6); rawItems.push({ kind: fr() < 0.5 ? 'coins' : 'gem', x: ix, y: 0, z: iz, settle: true }); }
    } else if (f.kind === 'vent') {
      f.air = 1;
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + fr(); rock(f.x + Math.cos(a) * 1.8, f.bed + 0.6, f.z + Math.sin(a) * 1.8, 0.8 + fr() * 0.4, undefined, false); }
    }
    for (const it of k.items) rawItems.push({ kind: it.kind, x: it.p.x, y: it.p.y, z: it.p.z });
    for (const e of k.eels) eels.push({ x: e.p.x, y: e.p.y, z: e.p.z, dx: e.d.x, dy: e.d.y, dz: e.d.z });
    if (k.g.length || k.alt.length || k.models.length || k.col.length) kits.push({ f, kit: k });
  }
  // scattered seabed boulders and valuables
  for (let i = 0; i < 110; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * R * 1.05, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (feats.some((f) => Math.hypot(f.x - x, f.z - z) < f.r + 2) || Math.hypot(x, z) < 8) continue;
    const s = 0.4 + Math.pow(r(), 2.2) * 3.4; rock(x, heightAt(x, z) + s * 0.1, z, s, s * (0.5 + r() * 0.5), s > 0.9);
  }
  const scatterKinds = ['coins', 'coins', 'gem', 'compass', 'amphora', 'coins', 'gem', 'bell'];
  for (let i = 0, made = 0; i < 200 && made < 11 + index; i++) {
    const al = r.range(14, R * 1.3), la = r.range(-R * 0.6, R * 0.6), [x, z] = toW(al, la);
    if (Math.hypot(x - cx, z - cz) > R * 0.82 || feats.some((f) => Math.hypot(f.x - x, f.z - z) < f.r)) continue;
    rawItems.push({ kind: scatterKinds[made % scatterKinds.length], x, y: 0, z, settle: true }); made++;
  }
  if (def.trench) for (let i = 0; i < 6; i++) {
    for (let tries = 0; tries < 30; tries++) { const la = r.range(-R * 0.55, R * 0.55), al = trenchAt + 9 * Math.sin(la * 0.035 + trPh) + r.range(-3, 3), [x, z] = toW(al, la); if (Math.hypot(x - cx, z - cz) > R * 0.86) continue; rawItems.push({ kind: ['chest', 'idol', 'gem', 'gem', 'bell', 'chest'][i], x, y: 0, z, settle: true }); break; }
  }

  // --- colliders and grid
  const cols = [];
  for (const { kit } of kits) for (const c of kit.col) cols.push(packCol(c));
  for (const rk of rocks) if (rk.s > 0.9) cols.push(packCol({ t: 0, c: new THREE.Vector3(rk.x, rk.y, rk.z), r: Math.min(rk.s, rk.sy) * 0.92 }));
  const GC = 8, gx0 = x0, gz0 = z0, GN = Math.ceil(S / GC), grid = Array.from({ length: GN * GN }, () => []);
  cols.forEach((c, ci) => {
    const i0 = clamp(Math.floor((c.minx - 1.6 - gx0) / GC), 0, GN - 1), i1 = clamp(Math.floor((c.maxx + 1.6 - gx0) / GC), 0, GN - 1);
    const j0 = clamp(Math.floor((c.minz - 1.6 - gz0) / GC), 0, GN - 1), j1 = clamp(Math.floor((c.maxz + 1.6 - gz0) / GC), 0, GN - 1);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) grid[j * GN + i].push(c);
  });
  const cell = (x, z) => grid[clamp(Math.floor((z - gz0) / GC), 0, GN - 1) * GN + clamp(Math.floor((x - gx0) / GC), 0, GN - 1)];
  function colSdf(x, y, z) { let d = 99; for (const c of cell(x, z)) { const v = colDist(c, x, y, z); if (v < d) d = v; } return d; }
  function sdf(x, y, z) { return Math.min(colSdf(x, y, z), (y - heightAt(x, z)) * 0.8); }
  /** Push a sphere out of the seabed and colliders; removes velocity into surfaces. */
  function collide(p, rad, v) {
    let hit = false;
    for (let it = 0; it < 2; it++) {
      for (const c of cell(p.x, p.z)) {
        const d = colDist(c, p.x, p.y, p.z, _n);
        if (d < rad) { p.addScaledVector(_n, rad - d); if (v) { const vn = v.dot(_n); if (vn < 0) v.addScaledVector(_n, -vn); } hit = true; }
      }
      const hy = heightAt(p.x, p.z);
      if (p.y - rad < hy + 0.02) { normalAt(p.x, p.z, _n); const pen = (hy + rad - p.y) * _n.y; p.addScaledVector(_n, pen); if (p.y - rad < hy - 0.3) p.y = hy + rad - 0.3; if (v) { const vn = v.dot(_n); if (vn < 0) v.addScaledVector(_n, -vn); } hit = true; }
    }
    return hit;
  }

  // --- finalise valuables: drop to the seabed or push clear of colliders; value grows with depth
  const items = [];
  rawItems.forEach((it, i) => {
    const p = new THREE.Vector3(it.x, it.y, it.z);
    if (it.settle) p.y = heightAt(p.x, p.z) + (it.lift || 0.02);
    for (let k = 0; k < 40 && colSdf(p.x, p.y + 0.25, p.z) < 0.3; k++) p.y += 0.15;
    p.y = Math.max(p.y, heightAt(p.x, p.z) + 0.02);
    const base = ITEMS[it.kind], depth = -p.y;
    items.push({ id: i, kind: it.kind, x: p.x, y: p.y, z: p.z, ry: r() * TAU, value: Math.round((base.value * (1 + depth / 32)) / 5) * 5, kg: base.kg, sealed: it.kind === 'chest', taken: false, glint: base.glint, depth });
  });
  // creatures (Calm mode skips the hostile ones when spawning)
  const schools = [];
  const homes = feats.filter((f) => f.kind !== 'vent' && f.kind !== 'buoy');
  for (let i = 0; i < 4; i++) {
    const h = homes[i % homes.length] || { x: cx, z: cz, bed: baseH(cx, cz) }, a = r() * TAU;
    const x = h.x + Math.cos(a) * 12, z = h.z + Math.sin(a) * 12, y = Math.min(-3, lerp(h.bed, 0, 0.35) - 2);
    schools.push({ x, y, z, n: 18 + r.int(0, 14), kind: i % 3, deep: h.bed < -45 });
  }
  const jellies = [];
  for (let i = 0; i < 5 + index; i++) {
    const al = r.range(20, R * 1.2), la = r.range(-R * 0.5, R * 0.5), [x, z] = toW(al, la), floorY = heightAt(x, z);
    if (Math.hypot(x, z) < 22) continue;
    jellies.push({ x, y: lerp(floorY, -2, 0.25 + r() * 0.5), z });
  }
  let predator = null;
  if (def.trench) {
    const pts = []; for (let i = 0; i <= 6; i++) { const la = lerp(-R * 0.5, R * 0.5, i / 6), al = trenchAt + 9 * Math.sin(la * 0.035 + trPh), [x, z] = toW(al, la); pts.push({ x, y: -def.trench + 9, z }); }
    predator = { path: pts, rim: -f1 - 4 };
  }
  // plants: kelp forests in the shallows, seagrass on sand, coral heads, glowing plants in the dark
  const kelp = [], grass = [], coral = [], glow = [];
  const nearFeat = (x, z, pad) => feats.some((f) => f.kind !== 'vent' && f.kind !== 'buoy' && f.kind !== 'garden' && Math.hypot(f.x - x, f.z - z) < f.r + pad);
  for (let i = 0; i < 5000 && kelp.length < 340; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * R * 1.1, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, y = heightAt(x, z);
    if (y < -24 || y > -3.5 || n(x * 0.035 + 50, z * 0.035) < 0.05 || nearFeat(x, z, 1) || Math.hypot(x, z) < 6) continue;
    kelp.push({ x, y: y - 0.1, z, s: Math.min(-y - 1.5, 5 + r() * 9), ry: r() * TAU, c: r() });
  }
  for (const f of feats) if (f.kind === 'garden') for (let i = 0; i < 40; i++) { const a = r() * TAU, d = f.r + 3 + r() * 6, x = f.x + Math.cos(a) * d, z = f.z + Math.sin(a) * d, y = heightAt(x, z); if (y < -40) continue; kelp.push({ x, y: y - 0.1, z, s: Math.min(-y - 1.5, 6 + r() * 8), ry: r() * TAU, c: r() }); }
  for (let i = 0; i < 9000 && grass.length < 2800; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * R * 1.12, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, y = heightAt(x, z);
    if (y < -42 || n(x * 0.05 - 20, z * 0.05) < -0.15 || nearFeat(x, z, -2)) continue;
    grass.push({ x, y, z, s: 0.35 + r() * 0.7, ry: r() * TAU, c: r() });
  }
  for (let i = 0; i < 5000 && coral.length < 420; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * R * 1.05, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, y = heightAt(x, z);
    if (y < -45 || n(x * 0.06 + 9, z * 0.06 - 4) < 0.1 || nearFeat(x, z, 0)) continue;
    coral.push({ x, y, z, s: 0.5 + r() * 1.3, ry: r() * TAU, t: r.int(0, 3), c: r.int(0, 5) });
  }
  for (const f of feats) if (f.kind === 'garden') for (let i = 0; i < 60; i++) { const a = r() * TAU, d = r() * (f.r - 0.5), x = f.x + Math.cos(a) * d, z = f.z + Math.sin(a) * d; coral.push({ x, y: heightAt(x, z), z, s: 0.6 + r() * 1.2, ry: r() * TAU, t: r.int(0, 3), c: r.int(0, 5) }); }
  for (let i = 0; i < 6000 && glow.length < 300; i++) {
    const a = r() * TAU, d = Math.sqrt(r()) * R * 1.1, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, y = heightAt(x, z);
    if (y > -34 || n(x * 0.07 - 3, z * 0.07 + 11) < -0.1) continue;
    glow.push({ x, y, z, s: 0.5 + r() * 1.4, ry: r() * TAU, c: [0x34f0c8, 0x60a0ff, 0xb070ff, 0x34f0c8][r.int(0, 3)] });
  }
  if (def.trench) for (let i = 0; i < 2400 && glow.length < 430; i++) { const la = r.range(-R * 0.7, R * 0.7), al = trenchAt + 9 * Math.sin(la * 0.035 + trPh) + r.range(-15, 15), [x, z] = toW(al, la), y = heightAt(x, z); if (y > -f1 - 4 || Math.hypot(x - cx, z - cz) > R * 0.9) continue; glow.push({ x, y, z, s: 0.6 + r() * 1.6, ry: r() * TAU, c: [0x34f0c8, 0x60a0ff, 0xb070ff, 0xff70c0][r.int(0, 3)] }); }
  for (const g of glowSpots) glow.push({ x: g.x, y: heightAt(g.x, g.z), z: g.z, s: g.s, ry: r() * TAU, c: g.c });
  for (const c of crystals) c.y = heightAt(c.x, c.z) - 0.1;
  for (const v of vents) v.y = heightAt(v.x, v.z) + 1.2;
  for (const b of buoys) b.y = heightAt(b.x, b.z);

  const boat = { x: 0, z: 0, floor: heightAt(0, 0) };
  const site = {
    index, seed, def, name: def.name, R, cx, cz, ax, az, S, N, x0, z0, cs, H, feats, kits, rocks, crystals, pockets, sails, eels, clams, items, schools, jellies, predator, kelp, grass, coral, glow, vents, buoys, boat,
    heightAt, normalAt, sdf, colSdf, collide, cols, maxDepth: -Math.min(...H),
    trenchDist: def.trench ? (x, z) => Math.abs(trD(x, z)) : () => 1e9,
    inCave(x, y, z) { for (const f of feats) if (f.kind === 'cavern' && Math.hypot(x - f.x, z - f.z) < f.Rc - 0.8 && y < f.bed + f.Rc * 0.8) return f; return null; },
  };
  return site;
}

/** A compact fingerprint of everything the generator decides, for determinism tests. */
export function fingerprint(site) {
  let h = 2166136261 >>> 0;
  const mix = (v) => { h ^= Math.round(v * 100) | 0; h = Math.imul(h, 16777619) >>> 0; };
  for (const f of site.feats) { mix(f.x); mix(f.z); mix(f.bed); mix(f.kind.length); }
  for (const it of site.items) { mix(it.x); mix(it.y); mix(it.z); mix(it.value); }
  for (let i = 0; i < site.H.length; i += 97) mix(site.H[i]);
  mix(site.cols.length); mix(site.rocks.length); mix(site.kelp.length); mix(site.glow.length);
  return { hash: h.toString(16), items: site.items.length, feats: site.feats.map((f) => f.kind).join(','), cols: site.cols.length, maxDepth: Math.round(site.maxDepth) };
}
