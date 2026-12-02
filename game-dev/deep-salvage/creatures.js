// Creatures with plain, readable behaviour:
//  - fish schools (boids): harmless, scatter from the diver;
//  - jellyfish: drift and pulse, sting only on touch (the zone under the bell);
//  - moray eels: peek from holes, track you, coil (a clear tell) and lunge only when
//    you are close and in front of the hole;
//  - Old Lantern: patrols the trench, stalks divers who enter its territory (from further
//    away if the lamp is on), charges, then backs off. A burning flare draws it away.
import * as THREE from 'three';
import { patch } from './gfx.js';
import { fishGeo, jellyGeo, eelGeo, buildPredator } from './models.js';
import { clamp, lerp, damp, rng, TAU } from './util.js';

const FISH_COL = [[0xd8e6ee, 0x8fa6b4], [0xffd040, 0xff9a20], [0x4a90ff, 0xffe070]];
const JELLY_COL = [0xff70c0, 0x80c0ff, 0xc090ff];
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _u = new THREE.Vector3(), _c = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);

export function createCreatures(scene) {
  // ---- fish
  const MAXF = 150;
  const fishMat = patch(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { wiggle: 0.06 });
  const fishMesh = new THREE.InstancedMesh(fishGeo(), fishMat, MAXF); fishMesh.frustumCulled = false; fishMesh.count = 0; scene.add(fishMesh);
  const fp = new Float32Array(MAXF * 3), fv = new Float32Array(MAXF * 3), fs = new Float32Array(MAXF), fsch = new Int16Array(MAXF);
  let nf = 0; const schools = [];
  // ---- jellies, eels, predator (pooled meshes)
  const jg = jellyGeo(), jellies = [], jellyPool = [];
  const eelMat = new THREE.MeshLambertMaterial({ vertexColors: true }), eyeMat = new THREE.MeshBasicMaterial({ color: 0xe8f0c0 });
  const eels = [], eelPool = [];
  const pred = buildPredator(); pred.root.visible = false; scene.add(pred.root);
  const lureLight = new THREE.PointLight(0x7ffff0, 0, 26, 1); scene.add(lureLight);
  let P = null, hostile = true, time = 0;
  const events = [], log = { stings: [], lunges: [], charges: [], bites: 0 };

  function makeJelly(ci) {
    const bell = new THREE.Mesh(jg.bell, new THREE.MeshLambertMaterial({ color: JELLY_COL[ci], emissive: JELLY_COL[ci], emissiveIntensity: 0.55, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }));
    const ten = new THREE.LineSegments(jg.ten, new THREE.LineBasicMaterial({ color: JELLY_COL[ci], transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    const g = new THREE.Group(); g.add(bell, ten); g.userData = { bell, ten }; scene.add(g); return g;
  }
  function makeEel() {
    const geo = eelGeo(), m = new THREE.Mesh(geo, eelMat); m.frustumCulled = false; m.castShadow = true;
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), eyeMat), e2 = e1.clone(); scene.add(m, e1, e2);
    return { m, geo, e1, e2 };
  }

  function spawn(site, o) {
    clear(); hostile = !!o.hostile;
    const k = o.fishK ?? 1;
    for (const s of site.schools) {
      const cnt = Math.max(6, Math.round(s.n * k)); if (nf + cnt > MAXF) break;
      const sc = { x: s.x, y: s.y, z: s.z, i0: nf, n: cnt, kind: s.kind };
      const r = rng(Math.round(s.x * 31 + s.z * 17));
      for (let i = 0; i < cnt; i++, nf++) {
        fp[nf * 3] = s.x + (r() - 0.5) * 6; fp[nf * 3 + 1] = s.y + (r() - 0.5) * 3; fp[nf * 3 + 2] = s.z + (r() - 0.5) * 6;
        const a = r() * TAU; fv[nf * 3] = Math.cos(a); fv[nf * 3 + 1] = 0; fv[nf * 3 + 2] = Math.sin(a);
        fs[nf] = [0.42, 0.62, 0.55][s.kind] * (0.8 + r() * 0.4); fsch[nf] = schools.length;
        const C = FISH_COL[s.kind]; _c.setHex(C[0]).lerp(_c.clone().setHex(C[1]), r()); fishMesh.setColorAt(nf, _c);
      }
      schools.push(sc);
    }
    fishMesh.count = nf; if (fishMesh.instanceColor) fishMesh.instanceColor.needsUpdate = true;
    if (!hostile) return;
    site.jellies.forEach((j, i) => {
      const g = jellyPool.pop() || makeJelly(i % 3); g.visible = true; g.position.set(j.x, j.y, j.z);
      jellies.push({ g, x: j.x, y: j.y, z: j.z, hy: j.y, vx: 0, vy: 0, vz: 0, ph: i * 0.37, seed: i * 1.7, cd: 0 });
    });
    for (const e of site.eels) {
      const mm = eelPool.pop() || makeEel(); mm.m.visible = mm.e1.visible = mm.e2.visible = true;
      const d = new THREE.Vector3(e.dx, e.dy, e.dz).normalize();
      eels.push({ ...mm, a: new THREE.Vector3(e.x, e.y, e.z), d, aim: d.clone(), ext: 0.2, state: 'hide', t: 0, cd: 0, bit: false, ld: d.clone() });
    }
    if (site.predator) {
      const p0 = site.predator.path[0];
      P = { pos: new THREE.Vector3(p0.x, p0.y, p0.z), vel: new THREE.Vector3(1, 0, 0), state: 'patrol', wp: 1, dir: 1, t: 0, cd: 0, open: 0, ang: 0, path: site.predator.path, rim: site.predator.rim, lure: 0 };
      pred.root.visible = true; pred.root.position.copy(P.pos);
    }
  }
  function clear() {
    nf = 0; schools.length = 0; fishMesh.count = 0;
    for (const j of jellies) { j.g.visible = false; jellyPool.push(j.g); } jellies.length = 0;
    for (const e of eels) { e.m.visible = e.e1.visible = e.e2.visible = false; eelPool.push({ m: e.m, geo: e.geo, e1: e.e1, e2: e.e2 }); } eels.length = 0;
    P = null; pred.root.visible = false; lureLight.intensity = 0;
    log.stings.length = 0; log.lunges.length = 0; log.charges.length = 0; log.bites = 0;
  }

  // ---------------------------------------------------------------- update
  function updateFish(dt, site, D) {
    for (const s of schools) {
      let cx = 0, cy = 0, cz = 0, ax = 0, ay = 0, az = 0;
      for (let i = s.i0; i < s.i0 + s.n; i++) { cx += fp[i * 3]; cy += fp[i * 3 + 1]; cz += fp[i * 3 + 2]; ax += fv[i * 3]; ay += fv[i * 3 + 1]; az += fv[i * 3 + 2]; }
      cx /= s.n; cy /= s.n; cz /= s.n; ax /= s.n; ay /= s.n; az /= s.n;
      // the school's home drifts slowly around its spawn point
      const hx = s.x + Math.sin(time * 0.05 + s.i0) * 8, hz = s.z + Math.cos(time * 0.04 + s.i0) * 8, hy = s.y + Math.sin(time * 0.07) * 1.5;
      for (let i = s.i0; i < s.i0 + s.n; i++) {
        const o = i * 3; let px = fp[o], py = fp[o + 1], pz = fp[o + 2], vx = fv[o], vy = fv[o + 1], vz = fv[o + 2];
        let fx = (cx - px) * 0.35 + (ax - vx) * 0.9 + (hx - px) * 0.06, fy = (cy - py) * 0.35 + (ay - vy) * 0.9 + (hy - py) * 0.12, fz = (cz - pz) * 0.35 + (az - vz) * 0.9 + (hz - pz) * 0.06;
        for (let j = s.i0; j < s.i0 + s.n; j++) {
          if (j === i) continue; const q = j * 3, dx = px - fp[q], dy = py - fp[q + 1], dz = pz - fp[q + 2], d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < 0.64 && d2 > 1e-6) { const k = (0.64 - d2) * 9 / Math.sqrt(d2); fx += dx * k; fy += dy * k; fz += dz * k; }
        }
        const dx = px - D.x, dy = py - D.y, dz = pz - D.z, dd = Math.sqrt(dx * dx + dy * dy + dz * dz);
        let flee = 0; if (dd < 4.5) { flee = 1 - dd / 4.5; const k = flee * 14 / (dd + 0.1); fx += dx * k; fy += dy * k * 0.5; fz += dz * k; }
        const fl = site.heightAt(px, pz) + 1.3; if (py < fl) fy += (fl - py) * 6;
        if (py > -1.5) fy -= (py + 1.5) * 6;
        if (((i + (time * 60) | 0) & 3) === 0 && site.colSdf(px, py, pz) < 1.2) fy += 30;
        vx += fx * dt; vy += fy * dt; vz += fz * dt;
        const sp = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1, mx = 2.2 + flee * 3, mn = 0.9;
        if (sp > mx) { vx *= mx / sp; vy *= mx / sp; vz *= mx / sp; } else if (sp < mn) { vx *= mn / sp; vy *= mn / sp; vz *= mn / sp; }
        vy *= 0.97;
        px += vx * dt; py += vy * dt; pz += vz * dt;
        fp[o] = px; fp[o + 1] = py; fp[o + 2] = pz; fv[o] = vx; fv[o + 1] = vy; fv[o + 2] = vz;
      }
    }
  }
  function syncFish() {
    const e = fishMesh.instanceMatrix.array;
    for (let i = 0; i < nf; i++) {
      const o = i * 3, s = fs[i]; let zx = fv[o], zy = fv[o + 1], zz = fv[o + 2]; const l = Math.sqrt(zx * zx + zy * zy + zz * zz) || 1; zx /= l; zy /= l; zz /= l;
      let xx = zz, xz = -zx; const xl = Math.sqrt(xx * xx + xz * xz) || 1; xx /= xl; xz /= xl;
      const yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
      const m = i * 16;
      e[m] = xx * s; e[m + 1] = 0; e[m + 2] = xz * s; e[m + 3] = 0;
      e[m + 4] = yx * s; e[m + 5] = yy * s; e[m + 6] = yz * s; e[m + 7] = 0;
      e[m + 8] = zx * s; e[m + 9] = zy * s; e[m + 10] = zz * s; e[m + 11] = 0;
      e[m + 12] = fp[o]; e[m + 13] = fp[o + 1]; e[m + 14] = fp[o + 2]; e[m + 15] = 1;
    }
    fishMesh.instanceMatrix.needsUpdate = true;
  }

  function updateJellies(dt, site, D) {
    for (const j of jellies) {
      j.ph += dt / 2.6; const ph = j.ph % 1, c = ph < 0.22 ? Math.sin((ph / 0.22) * Math.PI) : 0;
      j.vy += c * 1.4 * dt - 0.18 * dt; j.vy *= Math.exp(-1.2 * dt);
      j.vx += Math.sin(time * 0.21 + j.seed) * 0.08 * dt; j.vz += Math.cos(time * 0.17 + j.seed * 1.3) * 0.08 * dt; j.vx *= 0.995; j.vz *= 0.995;
      if (j.y > j.hy + 3) j.vy -= 0.4 * dt; if (j.y < j.hy - 3) j.vy += 0.4 * dt;
      const fl = site.heightAt(j.x, j.z) + 2.5; if (j.y < fl) j.vy += (fl - j.y) * dt;
      j.x += j.vx * dt; j.y = Math.min(-1.5, j.y + j.vy * dt); j.z += j.vz * dt;
      const b = j.g.userData.bell; b.scale.set(1 + c * 0.14, 1 - c * 0.24, 1 + c * 0.14);
      j.g.userData.ten.rotation.set(Math.sin(time * 0.9 + j.seed) * 0.12, 0, Math.cos(time * 0.7 + j.seed) * 0.12);
      j.g.userData.ten.scale.y = 1 + c * 0.1;
      j.g.position.set(j.x, j.y, j.z);
      j.cd -= dt;
      const hx = D.x - j.x, hz = D.z - j.z, dy = D.y - j.y, hd = Math.hypot(hx, hz);
      if (j.cd <= 0 && hd < 0.95 && dy > -2.6 && dy < 0.7) { j.cd = 1.6; events.push({ type: 'sting', x: j.x, y: j.y, z: j.z }); log.stings.push({ hd, dy }); }
    }
  }

  function poseEel(e) {
    const B = _v.copy(e.a).addScaledVector(e.d, -1.8), H = _w.copy(e.a).addScaledVector(e.aim, e.ext * 2.7 + 0.05);
    const pos = e.geo.attributes.position.array, nrm = e.geo.attributes.normal.array, RINGS = 14, SIDES = 7;
    let side = _u.crossVectors(e.aim, UP); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize();
    const T = new THREE.Vector3(), N1 = new THREE.Vector3(), N2 = new THREE.Vector3(), Pt = new THREE.Vector3();
    for (let i = 0; i < RINGS; i++) {
      const t = i / (RINGS - 1), it = 1 - t;
      Pt.set(it * it * B.x + 2 * it * t * e.a.x + t * t * H.x, it * it * B.y + 2 * it * t * e.a.y + t * t * H.y, it * it * B.z + 2 * it * t * e.a.z + t * t * H.z);
      const wig = Math.sin(time * 5 - t * 9) * 0.07 * t * (e.state === 'lunge' ? 0.3 : 1); Pt.addScaledVector(side, wig);
      T.set(2 * it * (e.a.x - B.x) + 2 * t * (H.x - e.a.x), 2 * it * (e.a.y - B.y) + 2 * t * (H.y - e.a.y), 2 * it * (e.a.z - B.z) + 2 * t * (H.z - e.a.z)).normalize();
      N1.crossVectors(T, UP); if (N1.lengthSq() < 1e-4) N1.set(1, 0, 0); N1.normalize(); N2.crossVectors(T, N1);
      const r = 0.17 * Math.sqrt(Math.sin(Math.PI * clamp(t * 0.86 + 0.1, 0, 1))) * (t > 0.8 ? 1.15 : 1);
      for (let j = 0; j < SIDES; j++) {
        const a = (j / SIDES) * TAU, ca = Math.cos(a), sa = Math.sin(a), o = (i * SIDES + j) * 3;
        const nx = N1.x * sa + N2.x * ca, ny = N1.y * sa + N2.y * ca, nz = N1.z * sa + N2.z * ca;
        pos[o] = Pt.x + nx * r; pos[o + 1] = Pt.y + ny * r; pos[o + 2] = Pt.z + nz * r; nrm[o] = nx; nrm[o + 1] = ny; nrm[o + 2] = nz;
      }
      if (i === RINGS - 3) { e.e1.position.copy(Pt).addScaledVector(N1, 0.11).addScaledVector(N2, -0.07); e.e2.position.copy(Pt).addScaledVector(N1, -0.11).addScaledVector(N2, -0.07); }
    }
    e.geo.attributes.position.needsUpdate = true; e.geo.attributes.normal.needsUpdate = true; e.geo.computeBoundingSphere();
  }
  function updateEels(dt, D) {
    for (const e of eels) {
      _v.copy(D).sub(e.a); const dist = _v.length(), dir = _v.divideScalar(dist || 1), front = dir.dot(e.d);
      e.t += dt; e.cd -= dt; let want = 0.22, aimK = 0;
      if (e.state === 'hide') { if (dist < 7.5 && front > 0) { e.state = 'watch'; e.t = 0; } }
      else if (e.state === 'watch') {
        want = 0.42; aimK = 0.5;
        if (dist > 9 || front < -0.1) { e.state = 'hide'; e.t = 0; }
        else if (dist < 3.3 && front > 0.35 && e.cd <= 0) { e.state = 'coil'; e.t = 0; }
      } else if (e.state === 'coil') {
        want = 0.12; aimK = 0.6;
        if (e.t > 0.7) { e.state = 'lunge'; e.t = 0; e.bit = false; e.ld.copy(dir); log.lunges.push({ dist, front }); events.push({ type: 'hiss', x: e.a.x, y: e.a.y, z: e.a.z }); }
      } else if (e.state === 'lunge') {
        want = 1; e.aim.lerp(e.ld, 0.5).normalize();
        const hx = e.a.x + e.aim.x * e.ext * 2.7 - D.x, hy = e.a.y + e.aim.y * e.ext * 2.7 - D.y, hz = e.a.z + e.aim.z * e.ext * 2.7 - D.z;
        if (!e.bit && hx * hx + hy * hy + hz * hz < 0.85 * 0.85) { e.bit = true; events.push({ type: 'eel', x: e.a.x, y: e.a.y, z: e.a.z, dx: e.ld.x, dy: e.ld.y, dz: e.ld.z }); log.bites++; }
        if (e.t > 0.5) { e.state = 'retreat'; e.t = 0; e.cd = 3.5; }
      } else if (e.state === 'retreat') { want = 0.1; if (e.t > 1.3) { e.state = 'hide'; e.t = 0; } }
      e.ext = damp(e.ext, want, e.state === 'lunge' ? 14 : 4, dt);
      if (aimK) { _w.copy(e.d).lerp(dir, aimK).normalize(); e.aim.lerp(_w, 1 - Math.exp(-5 * dt)).normalize(); }
      else if (e.state !== 'lunge') e.aim.lerp(e.d, 1 - Math.exp(-3 * dt)).normalize();
      poseEel(e);
    }
  }

  const LURE = { patrol: 0x60fff0, return: 0x60fff0, lured: 0x60fff0, retreat: 0x60fff0, stalk: 0xffb040, charge: 0xff3020 };
  function updatePredator(dt, site, ctx) {
    if (!P) return;
    const D = ctx.diver, inT = (x, y, z) => site.trenchDist(x, z) < 24 && y < P.rim + 8;
    const diverIn = inT(D.x, D.y, D.z), dist = P.pos.distanceTo(D);
    P.t += dt; P.cd -= dt;
    let flare = null; for (const f of ctx.flares) if (f.life > 0 && P.pos.distanceTo(f.p) < 34 && site.trenchDist(f.p.x, f.p.z) < 34) { flare = f; break; }
    if (flare && P.state !== 'lured') { P.state = 'lured'; P.t = 0; P.flare = flare; events.push({ type: 'lured' }); }
    let target = _v, speed = 3;
    const nearestWp = () => { let b = 0, bd = 1e9; P.path.forEach((p, i) => { const d = Math.hypot(p.x - P.pos.x, p.z - P.pos.z); if (d < bd) { bd = d; b = i; } }); return b; };
    switch (P.state) {
      case 'patrol': {
        const w = P.path[P.wp]; target.set(w.x, w.y + Math.sin(time * 0.3) * 3, w.z);
        if (P.pos.distanceTo(target) < 6) { if (P.wp + P.dir < 0 || P.wp + P.dir >= P.path.length) P.dir *= -1; P.wp += P.dir; }
        if (hostile && diverIn && P.cd <= 0 && dist < (ctx.lamp ? 28 : 13)) { P.state = 'stalk'; P.t = 0; P.ang = Math.atan2(P.pos.z - D.z, P.pos.x - D.x); events.push({ type: 'growl' }); }
        break;
      }
      case 'stalk': {
        P.ang += dt * 0.5; target.set(D.x + Math.cos(P.ang) * 11, Math.min(D.y + 1, P.rim + 4), D.z + Math.sin(P.ang) * 11); speed = 5;
        if (!diverIn) { P.state = 'return'; P.t = 0; }
        else if (P.t > 3.4) { P.state = 'charge'; P.t = 0; log.charges.push({ inTerritory: diverIn, dist }); events.push({ type: 'roar' }); }
        break;
      }
      case 'charge': {
        target.copy(D).addScaledVector(ctx.dvel, 0.4); speed = 12; P.open = damp(P.open, 1, 8, dt);
        if (dist < 2.5) { events.push({ type: 'bite', x: P.pos.x, y: P.pos.y, z: P.pos.z, dx: P.vel.x, dy: P.vel.y, dz: P.vel.z }); log.bites++; P.state = 'retreat'; P.t = 0; P.cd = 8; }
        else if (P.t > 3.2 || !diverIn) { P.state = 'retreat'; P.t = 0; P.cd = 5; }
        break;
      }
      case 'retreat': {
        const w = P.path[P.wp]; target.set(w.x, w.y, w.z); speed = 6;
        if (P.t > 5) { P.state = 'patrol'; P.t = 0; }
        break;
      }
      case 'return': { P.wp = nearestWp(); const w = P.path[P.wp]; target.set(w.x, w.y, w.z); speed = 5; if (P.pos.distanceTo(target) < 8) { P.state = 'patrol'; P.t = 0; } break; }
      case 'lured': {
        const f = P.flare;
        if (!f || f.life <= 0) { P.state = 'return'; P.t = 0; P.cd = 3; break; }
        P.ang += dt * 1.1; target.set(f.p.x + Math.cos(P.ang) * 4, f.p.y + 1.5, f.p.z + Math.sin(P.ang) * 4); speed = 4.5;
        break;
      }
    }
    if (P.state !== 'charge') P.open = damp(P.open, P.state === 'stalk' ? 0.25 : 0.05, 3, dt);
    // keep to the territory and off the trench floor
    if (site.trenchDist(target.x, target.z) > 22 && P.state !== 'lured') { const w = P.path[nearestWp()]; target.lerp(_w.set(w.x, target.y, w.z), 0.6); }
    target.y = Math.min(target.y, P.rim + 6);
    _w.copy(target).sub(P.pos); const dl = _w.length() || 1; _w.multiplyScalar(speed / dl);
    P.vel.lerp(_w, 1 - Math.exp(-(P.state === 'charge' ? 2.6 : 1.2) * dt));
    P.pos.addScaledVector(P.vel, dt);
    const fl = site.heightAt(P.pos.x, P.pos.z) + 2.6; if (P.pos.y < fl) { P.pos.y = fl; if (P.vel.y < 0) P.vel.y = 0; }
    // pose
    const r = pred.root, hs = Math.hypot(P.vel.x, P.vel.z);
    r.position.copy(P.pos); r.rotation.set(0, 0, 0, 'YXZ');
    r.rotation.y = Math.atan2(P.vel.x, P.vel.z); r.rotation.x = -Math.atan2(P.vel.y, hs) * 0.7;
    const sp = P.vel.length();
    pred.tail.rotation.y = Math.sin(time * (2 + sp * 0.7)) * (0.25 + sp * 0.03); pred.fin.rotation.y = Math.sin(time * (2 + sp * 0.7) - 1) * 0.4;
    pred.jaw.rotation.x = P.open * 0.75;
    const lc = LURE[P.state]; pred.lure.material.color.setHex(lc); lureLight.color.setHex(lc);
    P.lure = damp(P.lure, P.state === 'charge' ? 1 : P.state === 'stalk' ? 0.8 : 0.55, 4, dt);
    pred.lure.getWorldPosition(lureLight.position); lureLight.intensity = P.lure * 5 * (0.85 + 0.15 * Math.sin(time * 9));
  }

  return {
    fishMesh, lureLight, log,
    spawn, clear,
    get predator() { return P; },
    get jellies() { return jellies; }, get eels() { return eels; },
    get counts() { return { fish: nf, jellies: jellies.length, eels: eels.length, predator: P ? 1 : 0, hostile: jellies.length + eels.length + (P ? 1 : 0) }; },
    /** Advance all creatures. ctx: { site, diver, dvel, lamp, flares }. Returns this frame's events. */
    update(dt, ctx) {
      time += dt; events.length = 0;
      updateFish(dt, ctx.site, ctx.diver);
      updateJellies(dt, ctx.site, ctx.diver);
      updateEels(dt, ctx.diver);
      updatePredator(dt, ctx.site, ctx);
      return events;
    },
    sync() { syncFish(); },
  };
}
