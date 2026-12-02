// Little voxel townsfolk (who run away waving their arms), traffic, and the
// toy-like defenders that turn up as the alarm rises: lifeguard buggies that
// squirt water, police cars that throw nets, helicopters with water balloons.
// Nobody gets hurt: people always dodge, and smashed vehicles were empty toys.
import { model, PEOPLE } from './models.js';
import { S, shoreZ } from './world.js';
import { clamp, fxr as R } from './util.js';

/** Push a circle (e.x, e.z, rad) out of solid props. Returns true if it touched one. */
export function collide(world, e, rad, filter) {
  let hit = false;
  world.forEachNear(e.x, e.z, rad, (o) => {
    if (!o.m.solid || (filter && !filter(o))) return;
    const cx = clamp(e.x, o.minx, o.maxx), cz = clamp(e.z, o.minz, o.maxz);
    const dx = e.x - cx, dz = e.z - cz, d2 = dx * dx + dz * dz;
    if (d2 >= rad * rad) return;
    hit = true;
    if (d2 < 1e-8) {
      const l = e.x - o.minx, r = o.maxx - e.x, t = e.z - o.minz, b = o.maxz - e.z, m = Math.min(l, r, t, b);
      if (m === l) e.x = o.minx - rad; else if (m === r) e.x = o.maxx + rad; else if (m === t) e.z = o.minz - rad; else e.z = o.maxz + rad;
    } else { const d = Math.sqrt(d2); e.x = cx + (dx / d) * rad; e.z = cz + (dz / d) * rad; }
  });
  return hit;
}

export const DEFENDERS = {
  buggy: { key: 'buggy', speed: 7.5, keep: 3.2, cd: 1.6, tier: 2, value: 40, hp: 2 },
  police: { key: 'police', speed: 9, keep: 6.5, cd: 3.4, tier: 3, value: 55, hp: 2 },
  heli: { key: 'heli', speed: 8, keep: 0, cd: 2.5, tier: 5, value: 140, hp: 2, air: true },
};

export function createActors(world, fx, sfx) {
  const people = [], traffic = [], defenders = [], shots = [];
  let maxPeople = 28, maxCars = 8;

  const setKey = (e, key) => { if (e.key === key) return; world.removeInst(e); e.key = key; world.addInst(e); };
  const bounds = (e) => { const m = model(e.key), sw = Math.abs(Math.sin(e.rot)) > 0.5, k = e.sx || 1, hx = (sw ? m.hz : m.hx) * k, hz = (sw ? m.hx : m.hz) * k; e.minx = e.x - hx; e.maxx = e.x + hx; e.minz = e.z - hz; e.maxz = e.z + hz; e.r = Math.max(hx, hz); };
  const onLand = (x, z) => z < shoreZ(x) - 0.8;
  const inView = (v, x, z, m = 0) => x > v.x0 - m && x < v.x1 + m && z > v.z0 - m && z < v.z1 + m;

  // ---------------- people ----------------
  function spawnPerson(v, crab) {
    const list = [];
    for (const ch of world.chunks.values()) if (ch.spots.length && ch.cx * S < v.x1 + 4 && ch.cx * S + S > v.x0 - 4 && ch.cz * S < v.z1 + 4 && ch.cz * S + S > v.z0 - 4) list.push(ch);
    if (!list.length) return;
    const ch = list[(R() * list.length) | 0], sp = ch.spots[(R() * ch.spots.length) | 0];
    const gx = ch.cx * S + sp[0] + (R() - 0.5), gz = ch.cz * S + sp[1] + (R() - 0.5);
    if (Math.hypot(gx - crab.x, gz - crab.z) < 5 + crab.r * 2 || !onLand(gx, gz)) return;
    const look = (R() * PEOPLE) | 0;
    const p = { key: `person${look}_0`, look, x: gx, z: gz, y: 0, rot: R() * 6.28, slot: -1, dir: R() * 6.28, sp: 0.8 + R() * 0.6, t: R() * 3, flee: 0, ph: R() * 6, yelled: 0 };
    world.addInst(p); people.push(p);
  }
  function updatePeople(dt, crab, v) {
    if (people.length < maxPeople && R() < 0.5) spawnPerson(v, crab);
    const scare = 4 + crab.r * 3;
    for (let i = people.length - 1; i >= 0; i--) {
      const p = people[i];
      const dx = p.x - crab.x, dz = p.z - crab.z, dist = Math.hypot(dx, dz) || 0.01;
      if (!inView(v, p.x, p.z, 14 + crab.r * 2) || !world.chunkAt(p.x, p.z)) { world.removeInst(p); people.splice(i, 1); continue; }
      if (dist < scare) { if (p.flee <= 0 && p.yelled <= 0 && R() < 0.35) { sfx.eek(); p.yelled = 3; } p.flee = 2.5; }
      p.yelled -= dt;
      let sp;
      if (p.flee > 0) {
        p.flee -= dt;
        const want = Math.atan2(dz, dx) + Math.sin(p.ph * 0.7) * 0.5;
        p.dir = want; sp = 3.4; p.ph += dt * 16;
      } else {
        p.t -= dt; if (p.t <= 0) { p.t = 2 + R() * 3; p.dir += (R() - 0.5) * 2.2; p.sp = R() < 0.25 ? 0 : 0.8 + R() * 0.6; }
        sp = p.sp; p.ph += dt * 9 * (sp > 0 ? 1 : 0);
      }
      p.x += Math.cos(p.dir) * sp * dt; p.z += Math.sin(p.dir) * sp * dt;
      if (dist < crab.r + 0.5) { p.x = crab.x + (dx / dist) * (crab.r + 0.5); p.z = crab.z + (dz / dist) * (crab.r + 0.5); }
      if (collide(world, p, 0.3)) p.dir += 1.4 + R();
      if (!onLand(p.x, p.z)) { p.z = shoreZ(p.x) - 0.8; p.dir = -Math.PI / 2; }
      p.rot = -p.dir + Math.PI / 2;
      p.y = p.flee > 0 ? Math.abs(Math.sin(p.ph)) * 0.22 : sp > 0 ? Math.abs(Math.sin(p.ph)) * 0.06 : 0;
      setKey(p, `person${p.look}_${p.flee > 0 && Math.sin(p.ph * 0.5) > -0.6 ? 1 : 0}`);
      world.updateInst(p);
    }
  }

  // ---------------- traffic ----------------
  function spawnCar(v) {
    const horiz = R() < 0.6;
    let x, z, dir;
    if (horiz) {
      const cz0 = Math.floor(v.z0 / S), cz1 = Math.min(-1, Math.floor(v.z1 / S));
      if (cz1 < cz0) return;
      const cz = cz0 + ((R() * (cz1 - cz0 + 1)) | 0), east = R() < 0.5;
      z = cz * S + (east ? 38.6 : 36); dir = east ? 0 : Math.PI; x = east ? v.x0 - 6 : v.x1 + 6;
    } else {
      const cx0 = Math.floor(v.x0 / S), cx1 = Math.floor(v.x1 / S), cx = cx0 + ((R() * (cx1 - cx0 + 1)) | 0), south = R() < 0.5;
      x = cx * S + (south ? 1.6 : 4.4); dir = south ? Math.PI / 2 : -Math.PI / 2; z = south ? v.z0 - 6 : Math.min(-6, v.z1 + 6);
      if (z > -4) return;
    }
    const key = R() < 0.1 ? 'taxi' : R() < 0.15 ? 'van' + ((R() * 3) | 0) : 'car' + ((R() * 6) | 0);
    const c = { key, x, z, y: 0, rot: 0, dir, sp: 5 + R() * 3, cur: 0, slot: -1, honk: 0, traffic: true, m: model(key), alive: true };
    c.rot = Math.PI / 2 - dir; c.cur = c.sp; bounds(c);
    world.addInst(c); traffic.push(c);
  }
  function updateTraffic(dt, crab, v) {
    if (traffic.length < maxCars && R() < 0.03) spawnCar(v);
    for (let i = traffic.length - 1; i >= 0; i--) {
      const c = traffic[i];
      if (!c.alive || !inView(v, c.x, c.z, 30)) { world.removeInst(c); traffic.splice(i, 1); continue; }
      const fx2 = Math.cos(c.dir), fz = Math.sin(c.dir), dx = crab.x - c.x, dz = crab.z - c.z;
      const ahead = dx * fx2 + dz * fz, side = Math.abs(-dx * fz + dz * fx2);
      const blocked = ahead > 0 && ahead < 3 + crab.r * 1.5 && side < 1.2 + crab.r;
      let block2 = false;
      for (const o of traffic) if (o !== c) { const ox = o.x - c.x, oz = o.z - c.z, a = ox * fx2 + oz * fz; if (a > 0 && a < 4 && Math.abs(-ox * fz + oz * fx2) < 1) { block2 = true; break; } }
      const target = blocked || block2 ? 0 : c.sp;
      c.cur += (target - c.cur) * Math.min(1, dt * (target < c.cur ? 6 : 1.5));
      if (blocked && c.honk <= 0) { sfx.honk(); c.honk = 2.5 + R() * 2; }
      c.honk -= dt;
      c.x += fx2 * c.cur * dt; c.z += fz * c.cur * dt;
      // south-bound cars turn east onto the coast road
      if (Math.abs(fz) > 0.5 && fz > 0 && c.z > -1.4) { c.z = -1.4; c.dir = 0; c.rot = Math.PI / 2; }
      bounds(c); world.updateInst(c);
    }
  }

  // ---------------- defenders ----------------
  function spawnDefender(type, v, crab) {
    const D = DEFENDERS[type];
    for (let tries = 0; tries < 8; tries++) {
      const a = R() * Math.PI * 2, rad = Math.max(v.x1 - v.x0, v.z1 - v.z0) * 0.55 + 4;
      const x = crab.x + Math.cos(a) * rad, z = crab.z + Math.sin(a) * rad * 0.8;
      if (!D.air && (!onLand(x, z) || !world.chunkAt(x, z))) continue;
      const big = Math.max(1, Math.pow(crab.scale, 0.6) * 0.75);
      const e = { type, key: D.key, D, x, z, sx: big, sy: big, y: D.air ? 9 + crab.r * 2 : 0, rot: 0, slot: -1, cd: D.cd * (0.5 + R()), hp: D.hp, stun: 0, turn: 0, turnDir: 1, alive: true, m: model(D.key), tier: D.tier, value: D.value, def: true, ang: R() * 6.28 };
      if (collide(world, { x, z }, 1.2)) { const probe = { x, z }; collide(world, probe, 1.2); e.x = probe.x; e.z = probe.z; }
      bounds(e); world.addInst(e);
      if (D.air) { e.rotor = { key: 'rotor', x, z, y: e.y + 1.3 * big, rot: 0, slot: -1, sx: big, sy: big }; world.addInst(e.rotor); }
      defenders.push(e); return e;
    }
    return null;
  }
  function removeDefender(e) {
    world.removeInst(e); if (e.rotor) world.removeInst(e.rotor);
    e.alive = false; const i = defenders.indexOf(e); if (i >= 0) defenders.splice(i, 1);
  }
  const want = (lvl) => ({ buggy: lvl >= 1 ? Math.min(3, lvl) : 0, police: lvl >= 2 ? Math.min(2, lvl - 1) : 0, heli: lvl >= 3 ? lvl - 2 : 0 });
  let spawnCd = 0;
  function updateDefenders(dt, crab, v, lvl, game) {
    const w = want(lvl);
    spawnCd -= dt;
    if (spawnCd <= 0) {
      // spawn whichever kind is furthest below what this alarm level calls for (the rarer kinds win ties)
      let pick = null, gap = 0;
      for (const t of ['buggy', 'police', 'heli']) { const miss = w[t] - defenders.filter((d) => d.type === t).length; if (miss > 0 && miss >= gap) { gap = miss; pick = t; } }
      if (pick && spawnDefender(pick, v, crab)) { game.announce(pick); spawnCd = 1.6; }
    }
    for (let i = defenders.length - 1; i >= 0; i--) {
      const e = defenders[i], D = e.D;
      const dx = crab.x - e.x, dz = crab.z - e.z, dist = Math.hypot(dx, dz) || 0.01;
      if (dist > 160 + crab.r * 10 || (w[e.type] === 0 && !inView(v, e.x, e.z, 4))) { removeDefender(e); continue; }
      if (e.stun > 0) { e.stun -= dt; e.tz = Math.sin(e.stun * 20) * 0.3 * Math.min(1, e.stun); world.updateInst(e); continue; }
      e.tz = 0;
      const sp = D.speed * (1 + crab.r * 0.12);
      if (D.air) {
        e.ang += dt * 0.6;
        const tx = crab.x + Math.cos(e.ang) * (2 + crab.r), tz = crab.z + Math.sin(e.ang) * (2 + crab.r) + 1;
        const hx = tx - e.x, hz = tz - e.z, hd = Math.hypot(hx, hz) || 1;
        const s = Math.min(sp, hd * 2);
        e.x += (hx / hd) * s * dt; e.z += (hz / hd) * s * dt;
        e.y += (9 + crab.r * 2.2 - e.y) * dt;
        e.rot = Math.atan2(hx, hz); e.tx = Math.min(0.35, s * 0.03);
        e.rotor.x = e.x; e.rotor.z = e.z; e.rotor.y = e.y + 1.3 * e.sx; e.rotor.rot += dt * 30; world.updateInst(e.rotor);
        e.cd -= dt;
        if (e.cd <= 0 && hd < 4 + crab.r) { e.cd = D.cd; const b = { key: 'balloon', x: e.x, y: e.y - 0.4, z: e.z, vx: (crab.x - e.x) * 0.6 + crab.vx * 0.5, vy: 0, vz: (crab.z - e.z) * 0.6 + crab.vz * 0.5, rot: 0, slot: -1, kind: 'balloon' }; world.addInst(b); shots.push(b); sfx.drop(); }
      } else {
        let ang = Math.atan2(dz, dx);
        const keep = D.keep + crab.r;
        let go = dist > keep ? 1 : dist < keep * 0.7 ? -0.6 : 0;
        if (e.type === 'buggy' && go === 0) { ang += Math.PI / 2; go = 0.6; }
        if (e.turn > 0) { e.turn -= dt; ang += e.turnDir * 1.3; go = Math.max(go, 0.7); }
        const ox = e.x, oz = e.z;
        e.x += Math.cos(ang) * sp * go * dt; e.z += Math.sin(ang) * sp * go * dt;
        collide(world, e, 0.9, (o) => o.m.tier > crab.tier || o.m.tier >= 3);
        if (!onLand(e.x, e.z)) e.z = shoreZ(e.x) - 0.8;
        if (go > 0.3 && Math.hypot(e.x - ox, e.z - oz) < sp * go * dt * 0.3 && e.turn <= 0) { e.turn = 0.7; e.turnDir = R() < 0.5 ? -1 : 1; }
        const face = Math.atan2(e.x - ox, e.z - oz);
        if (Math.hypot(e.x - ox, e.z - oz) > 1e-4) e.rot = face; else e.rot = Math.atan2(dx, dz);
        e.cd -= dt;
        if (e.type === 'buggy' && dist < keep + 2.5) {
          if (e.cd < 0.5) fx.jet(e.x, 0.9, e.z, crab.x, crab.r * 0.6, crab.z);
          if (e.cd <= 0) { e.cd = D.cd; sfx.squirt(); game.hurt(2, 'squirt'); }
        } else if (e.type === 'police' && e.cd <= 0 && dist < keep + 6) {
          e.cd = D.cd; const T = 0.9;
          const n = { key: 'net', x: e.x, y: 1, z: e.z, vx: (crab.x + crab.vx * T - e.x) / T, vy: 11 * T / 2 * 1.0, vz: (crab.z + crab.vz * T - e.z) / T, rot: 0, slot: -1, kind: 'net', sx: 0.5 };
          n.vy = (22 * T) / 2; world.addInst(n); shots.push(n); sfx.toss();
        }
      }
      bounds(e); world.updateInst(e);
    }
    // projectiles
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i];
      s.vy -= 22 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.rot += dt * 5;
      if (s.y <= 0.2) {
        const d = Math.hypot(s.x - crab.x, s.z - crab.z);
        if (s.kind === 'balloon') { fx.splash(s.x, 0, s.z, 0.6, 26, 1.2); fx.ring(s.x, s.z, 2 + crab.r * 0.5, 0x9fe6f5, 0.45); sfx.splash(); if (d < 1.6 + crab.r * 0.8) game.hurt(6, 'balloon'); }
        else { if (d < 1.4 + crab.r) game.net(); else fx.dust(s.x, s.z, 0.5, 6); }
        world.removeInst(s); shots.splice(i, 1);
      } else world.updateInst(s);
    }
  }

  return {
    people, traffic, defenders, shots,
    update(dt, crab, view, lvl, game) {
      updatePeople(dt, crab, view);
      updateTraffic(dt, crab, view);
      if (game.rampage) updateDefenders(dt, crab, view, lvl, game);
      else if (defenders.length) for (const e of [...defenders]) removeDefender(e);
    },
    /** Vehicles (traffic and ground defenders) the crab can bump into or break. */
    forEachVehicle(x, z, rad, fn) {
      for (const c of traffic) if (c.alive && c.maxx > x - rad && c.minx < x + rad && c.maxz > z - rad && c.minz < z + rad) fn(c);
      for (const d of defenders) if (d.alive && !d.D.air && d.maxx > x - rad && d.minx < x + rad && d.maxz > z - rad && d.minz < z + rad) fn(d);
    },
    removeVehicle(c) { if (c.def) removeDefender(c); else { c.alive = false; world.removeInst(c); const i = traffic.indexOf(c); if (i >= 0) traffic.splice(i, 1); } },
    stun(x, z, rad, crabTier, onBreak) {
      for (const d of [...defenders]) { if (!d.alive) continue; const dist = Math.hypot(d.x - x, d.z - z); if (dist < rad + (d.D.air ? 0 : 0) && (!d.D.air || crabTier >= 4)) { if (d.tier <= crabTier + 1) onBreak(d); else d.stun = 2; } }
      for (const p of people) { const dx = p.x - x, dz = p.z - z, dd = Math.hypot(dx, dz); if (dd < rad * 1.6) { p.flee = 3; } }
    },
    setLimits(pe, ca) { maxPeople = pe; maxCars = ca; },
    clear() {
      for (const p of people) world.removeInst(p); for (const c of traffic) world.removeInst(c); for (const s of shots) world.removeInst(s);
      for (const d of [...defenders]) removeDefender(d);
      people.length = traffic.length = shots.length = 0; spawnCd = 0;
    },
    get counts() { return { people: people.length, traffic: traffic.length, defenders: defenders.length, shots: shots.length, buggy: defenders.filter((d) => d.type === 'buggy').length, police: defenders.filter((d) => d.type === 'police').length, heli: defenders.filter((d) => d.type === 'heli').length }; },
  };
}
