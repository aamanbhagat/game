// The 3D view: a glossy floor with lamplight baked in as pools of warm light,
// walls with cornices and paintings, props per place, swinging doors,
// sweeping cameras, laser beams, people with walk cycles, vision cones that
// stop at walls and shrink in the dark, status icons and noise rings.
// People and furniture are Kenney models (Mini Characters, Furniture Kit; CC0)
// when models.glb has loaded; the code-made versions are the fallback.
import * as THREE from 'three';
import { instanced } from '../shared/kenney.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { T, wrap } from './sim.js';
import { propGeos, personGeos, buildPerson, OUTFIT } from './models.js';
import { hashf, clamp } from './util.js';

const THEMES = {
  museum: { floorA: 0x8a6a4a, floorB: 0x7a5c3f, rug: 0x7a1f2b, wall: 0xd8cdb8, top: 0xefe6d2, trim: 0xb89a5a, restricted: 0x8a2a22, amb: 0x8a7a6a },
  gala: { floorA: 0xc9c1b2, floorB: 0x5a524a, rug: 0x7a1f2b, wall: 0xe2d8c2, top: 0xf4ecd8, trim: 0xc9a24a, restricted: 0x8a2a22, amb: 0x8a7a6a },
  lab: { floorA: 0xa3afb6, floorB: 0x939fa6, rug: 0x3f6f86, wall: 0xdfe6ea, top: 0xf2f6f8, trim: 0x5fb7d9, restricted: 0x9a3a32, amb: 0x7a8a99 },
  harbour: { floorA: 0x5c5e60, floorB: 0x535557, rug: 0x6b5a48, wall: 0x6e5c4a, top: 0x86735e, trim: 0x8a6a3e, restricted: 0x8a2a22, amb: 0x4a5a6a },
  penthouse: { floorA: 0x2c2b32, floorB: 0x232229, rug: 0x5a2a44, wall: 0x3c3b46, top: 0x55546a, trim: 0xc9a24a, restricted: 0x8a2a22, amb: 0x5a5a7a },
};
const WALL_H = 1.25;
const FACTION_CONE = { calm: new THREE.Color(0.25, 0.62, 1), sus: new THREE.Color(1, 0.74, 0.05), alert: new THREE.Color(1, 0.16, 0.1) };

// Which Kenney character wears each outfit, and how big the people and furniture are.
const KIT_PEOPLE = { agent: 'agent', security: 'security', staff: 'staff', lab: 'lab', dock: 'dock' };
const PERSON_S = 1.42;
const THEME_TINT = { museum: 0xb89a88, gala: 0xe0d0c0, lab: 0xffffff, harbour: 0xa09890, penthouse: 0xb8b0c8 };

export function createView(scene, renderer, kit = null) {
  const G = propGeos();
  const K = kit ? prepKit(kit) : null;
  const vc = new THREE.MeshLambertMaterial({ vertexColors: true });
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const people = {}; for (const k of Object.keys(OUTFIT)) people[k] = personGeos(OUTFIT[k]);
  const icons = makeIcons();
  const paintings = makePaintings();
  let V = null;
  const tmp = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), col = new THREE.Color();

  function build(sim) {
    dispose();
    const L = sim.L, { W, H } = sim, th = THEMES[L.theme] || THEMES.museum, group = new THREE.Group(); scene.add(group);
    const light = sim.light, tile = sim.tile;
    const isFloor = (t) => t !== T.WALL && t !== T.VOID && t !== T.WATER && t !== T.DUCT;
    const lt = (x, y) => { let s = 0, n = 0; for (const [dx, dy] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) { const i = sim.at(x + dx, y + dy); if (i >= 0 && tile[i] !== T.VOID) { s += light[i]; n++; } } return n ? s / n : 0; };
    // ---- floor: one mesh, baked lamplight in a vertex attribute ----
    const pos = [], colr = [], lit = [], idx = [];
    const A = new THREE.Color(th.floorA), B = new THREE.Color(th.floorB), RUG = new THREE.Color(th.rug), RES = new THREE.Color(th.restricted), EXIT = new THREE.Color(0x2f7a4a);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, t = tile[i];
      if (!(isFloor(t) || t === T.DUCT)) continue;
      const checker = L.theme === 'gala' || L.theme === 'lab' ? (x + y) & 1 : (hashf(x, y, 3) < 0.5 ? 1 : 0);
      let c = (checker ? A : B).clone();
      if (L.theme === 'museum' || L.theme === 'penthouse') c.multiplyScalar(0.92 + hashf(x, y, 5) * 0.16);
      if (L.floor[i] || t === T.RUG) c = RUG.clone().multiplyScalar(0.9 + hashf(x, y, 7) * 0.1);
      if (t === T.RESTRICT) c.lerp(RES, 0.55);
      if (t === T.EXIT) c = EXIT.clone();
      const b = pos.length / 3;
      for (const [vx, vy] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { pos.push(x + vx, 0, y + vy); colr.push(c.r, c.g, c.b); lit.push(lt(x + vx, y + vy)); }
      idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
    }
    const fg = new THREE.BufferGeometry();
    fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); fg.setAttribute('aLight', new THREE.Float32BufferAttribute(lit, 1)); fg.setIndex(idx); fg.computeVertexNormals();
    const warm = new THREE.Color(L.theme === 'lab' ? 0x9fb4c4 : L.theme === 'harbour' ? 0xffc98a : 0xffd9a0);
    const fmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: L.theme === 'harbour' ? 0.7 : 0.22, metalness: 0.05, envMap: envTex, envMapIntensity: L.theme === 'harbour' ? 0.2 : 0.55 });
    fmat.onBeforeCompile = (sh) => {
      sh.uniforms.uWarm = { value: warm };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLight; varying float vLight;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLight = aLight;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLight; uniform vec3 uWarm;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uWarm * (pow(vLight, 1.8) * 1.5);');
    };
    const floor = new THREE.Mesh(fg, fmat); floor.receiveShadow = true; group.add(floor);
    // water (the harbour)
    let water = null;
    if ([...tile].some((t) => t === T.WATER)) {
      const wp = new THREE.PlaneGeometry(W, H); wp.rotateX(-Math.PI / 2); wp.translate(W / 2, -0.18, H / 2);
      water = new THREE.Mesh(wp, new THREE.MeshStandardMaterial({ color: 0x0f2a3a, roughness: 0.08, metalness: 0.2, envMap: envTex, envMapIntensity: 0.9 })); group.add(water);
    }
    // ---- walls: unlit boxes with lamplight baked into their colour, plus caps and cornices ----
    const walls = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (tile[y * W + x] === T.WALL) walls.push([x, y]);
    const wm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, WALL_H, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), Math.max(1, walls.length));
    const cap = new THREE.InstancedMesh(new THREE.BoxGeometry(1.02, 0.08, 1.02), new THREE.MeshBasicMaterial({ color: 0xffffff }), Math.max(1, walls.length));
    wm.castShadow = true; wm.receiveShadow = true;
    const WC = new THREE.Color(th.wall), TC = new THREE.Color(th.top);
    walls.forEach(([x, y], k) => {
      tmp.makeTranslation(x + 0.5, WALL_H / 2, y + 0.5); wm.setMatrixAt(k, tmp);
      tmp.makeTranslation(x + 0.5, WALL_H + 0.04, y + 0.5); cap.setMatrixAt(k, tmp);
      let l = 0; for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const i = sim.at(x + dx, y + dy); if (i >= 0) l = Math.max(l, light[i]); }
      col.copy(WC).multiplyScalar(0.55 + 0.6 * l); wm.setColorAt(k, col);
      col.copy(TC).multiplyScalar(0.45 + 0.45 * l); cap.setColorAt(k, col);
    });
    group.add(wm, cap);
    // cornice along wall faces that look into a room (south faces read best from this camera)
    const trims = [], frames = [];
    for (const [x, y] of walls) { const s = sim.at(x, y + 1); if (s >= 0 && isFloor(tile[s])) { trims.push([x, y]); if (L.theme !== 'harbour' && L.theme !== 'lab' && hashf(x, y, 11) < 0.32) frames.push([x, y]); } }
    if (trims.length) {
      const tm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.1, 0.1), new THREE.MeshLambertMaterial({ color: th.trim }), trims.length);
      trims.forEach(([x, y], k) => { tmp.makeTranslation(x + 0.5, WALL_H - 0.12, y + 1.03); tm.setMatrixAt(k, tmp); }); group.add(tm);
      const sk = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.12, 0.06), new THREE.MeshLambertMaterial({ color: new THREE.Color(th.trim).multiplyScalar(0.6) }), trims.length);
      trims.forEach(([x, y], k) => { tmp.makeTranslation(x + 0.5, 0.06, y + 1.02); sk.setMatrixAt(k, tmp); }); group.add(sk);
    }
    for (const [x, y] of frames) {
      const fr = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.5, 0.04), new THREE.MeshLambertMaterial({ color: 0xb89a5a })); fr.position.set(x + 0.5, 0.95, y + 1.02); group.add(fr);
      const pi = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.4), new THREE.MeshBasicMaterial({ map: paintings[(hashf(x, y, 13) * paintings.length) | 0], color: new THREE.Color(1, 1, 1).multiplyScalar(0.45 + 0.6 * light[sim.at(x, y + 1)]) })); pi.position.set(x + 0.5, 0.95, y + 1.045); group.add(pi);
    }
    // ---- props per tile ----
    const add = (geo, x, y, ry = 0, s = 1, mat = vc) => { const m = new THREE.Mesh(geo, mat); m.position.set(x + 0.5, 0, y + 0.5); m.rotation.y = ry; m.scale.setScalar(s); m.castShadow = true; m.receiveShadow = true; group.add(m); return m; };
    const lamps = [], monitors = [];
    // Kenney furniture: gathered per model, then drawn as InstancedMeshes. Kenney models face +Z,
    // ours face +X, so a turn of ry for ours is ry + PI/2 for theirs.
    const inst = {};
    const kadd = (name, x, y, ry = 0, s = 1, o = {}) => { (inst[name] || (inst[name] = [])).push(K.place(name, x + 0.5 + (o.dx || 0), o.y || 0, y + 0.5 + (o.dz || 0), ry + Math.PI / 2, s, o.back)); };
    const fwd = (ry, d) => ({ dx: Math.cos(ry) * d, dz: -Math.sin(ry) * d });
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, t = tile[i], r = hashf(x, y, 17);
      if (t === T.TABLE) {
        if (sim.items.some((it) => it.x === x && it.y === y) || sim.terminals.some((tm) => tm.x === x && tm.y === y)) continue;
        if (K) {
          if (L.theme === 'lab') {
            const ry = r < 0.5 ? 0 : Math.PI, f = fwd(ry, -0.18), b = fwd(ry, 0.3);
            kadd('desk', x, y, ry, 1.25, f); kadd('computerScreen', x, y, ry, 1.25, { ...fwd(ry, -0.28), y: 0.47 }); kadd('chairDesk', x, y, ry + Math.PI, 1.1, b);
            const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.28), new THREE.MeshBasicMaterial({ color: 0x66d9ff }));
            const sp = fwd(ry, -0.195); sc.position.set(x + 0.5 + sp.dx, 0.475 + 0.2, y + 0.5 + sp.dz); sc.rotation.y = ry + Math.PI / 2; group.add(sc); monitors.push(sc);
          } else if (L.theme === 'harbour') { kadd('cardboardBoxClosed', x, y, r * 0.4, 3.4); }
          else if (L.theme === 'gala') kadd('tableCrossCloth', x, y, r < 0.5 ? 0 : Math.PI / 2, 1.1);
          else if (L.theme === 'penthouse') { if (r < 0.5) kadd('loungeDesignSofa', x, y, faceRoom(sim, x, y), 0.85, { back: 0.5 }); else kadd('tableCoffeeGlass', x, y, r < 0.75 ? 0 : Math.PI / 2, 1.3); }
          else kadd('table', x, y, r < 0.5 ? 0 : Math.PI / 2, 1.1);
        } else if (L.theme === 'lab') { add(G.desk, x, y, r < 0.5 ? 0 : Math.PI); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshBasicMaterial({ color: 0x66d9ff })); sc.position.set(x + 0.5 + (r < 0.5 ? 0.15 : -0.15), 0.86, y + 0.5); sc.rotation.y = r < 0.5 ? Math.PI / 2 : -Math.PI / 2; group.add(sc); monitors.push(sc); }
        else if (L.theme === 'harbour') add(G.crate, x, y, r * 0.3);
        else add(G.table, x, y, r < 0.5 ? 0 : Math.PI / 2);
      } else if (t === T.PILLAR) add(L.theme === 'harbour' ? G.containerStack : L.theme === 'museum' && r < 0.5 ? G.statue : G.pillar, x, y, L.theme === 'harbour' ? (r < 0.5 ? 0 : Math.PI / 2) : 0);
      else if (t === T.HIDE) {
        if (K && L.theme === 'harbour') { kadd('cardboardBoxClosed', x, y, r, 2.6, { dx: -0.15, dz: -0.12 }); kadd('cardboardBoxClosed', x, y, r * 2, 2.2, { dx: 0.2, dz: 0.18 }); kadd('cardboardBoxClosed', x, y, r * 3, 2, { dx: -0.12, dz: -0.1, y: 0.72 }); }
        else if (K && L.theme === 'lab') kadd('pottedPlant', x, y, r * 6, 2.1);
        else add(L.theme === 'harbour' ? G.crates : L.theme === 'lab' ? G.plant : G.curtain, x, y, faceRoom(sim, x, y));
      } else if (t === T.CUPBOARD) {
        if (K && L.theme !== 'lab' && L.theme !== 'harbour') kadd('bookcaseClosedDoors', x, y, faceRoom(sim, x, y), 2.05, { back: 0.5 });
        else add(L.theme === 'lab' || L.theme === 'harbour' ? G.locker : G.cupboard, x, y, faceRoom(sim, x, y));
      } else if (t === T.LAMP) {
        if (K) kadd('lampRoundFloor', x, y, r * 6, 1.75);
        else { add(G.lampStand, x, y); const sh = add(G.lampShade, x, y, 0, 1, new THREE.MeshBasicMaterial({ color: 0xffe2a8 })); sh.castShadow = false; }
        lamps.push([x + 0.5, y + 0.5]);
      }
      else if (t === T.GLASS) { const g = new THREE.Mesh(new THREE.BoxGeometry(1, 1.4, 1), new THREE.MeshStandardMaterial({ color: 0x9fd2ee, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, envMap: envTex, depthWrite: false })); g.position.set(x + 0.5, 0.7, y + 0.5); g.renderOrder = 2; group.add(g); }
      else if (t === T.GRATE) add(G.grate, x, y);
      else if (t === T.DUCT) add(G.duct, x, y);
    }
    if (K) {
      const tint = new THREE.Color(THEME_TINT[L.theme] || 0xffffff);
      for (const [name, mats] of Object.entries(inst)) {
        const ig = instanced(kit, name, mats); ig.userData.kit = true;
        for (const m of ig.children) { m.userData.kit = true; for (let k = 0; k < mats.length; k++) m.setColorAt(k, tint); if (m.instanceColor) m.instanceColor.needsUpdate = true; m.computeBoundingSphere(); }
        group.add(ig);
      }
    }
    // ceiling lamps over the floor: a fixture you can see, chandeliers at the gala
    for (const l of L.lamps) {
      if (tile[sim.at(Math.floor(l.x), Math.floor(l.y))] === T.LAMP) continue;
      if (L.theme === 'gala' || L.theme === 'penthouse') { const m = new THREE.Mesh(G.chandelier, vc); m.position.set(l.x, 1.75, l.y); group.add(m); }
      lamps.push([l.x, l.y]);
    }
    // ---- doors ----
    const doors = [];
    for (const d of sim.doors.values()) {
      const vertical = tile[sim.at(d.x, d.y - 1)] === T.WALL || tile[sim.at(d.x, d.y + 1)] === T.WALL; // wall above and below: you pass east-west
      const pivot = new THREE.Group(); pivot.position.set(d.x + (vertical ? 0.5 : 0.04), 0, d.y + (vertical ? 0.04 : 0.5));
      const lockC = d.lock === 'red' ? 0xd8382a : d.lock === 'blue' ? 0x2f7bff : d.lock === 'yellow' ? 0xf2c230 : d.lock === 'term' ? 0x9a5cff : null;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(vertical ? 0.1 : 0.92, 1.38, vertical ? 0.92 : 0.1), new THREE.MeshLambertMaterial({ color: L.theme === 'lab' ? 0xb9c6cf : L.theme === 'harbour' ? 0x6a7480 : 0x6b4a31 }));
      panel.position.set(vertical ? 0 : 0.46, 0.69, vertical ? 0.46 : 0); panel.castShadow = true; pivot.add(panel);
      let led = null;
      if (lockC) { const stripe = new THREE.Mesh(new THREE.BoxGeometry(vertical ? 0.12 : 0.92, 0.1, vertical ? 0.92 : 0.12), new THREE.MeshBasicMaterial({ color: lockC })); stripe.position.set(vertical ? 0 : 0.46, 1.05, vertical ? 0.46 : 0); pivot.add(stripe); led = stripe; }
      group.add(pivot); doors.push({ d, pivot, vertical, led, lockC, a: 0 });
    }
    // ---- items, terminals, cameras, lasers, exit ----
    const items = sim.items.map((it) => {
      const g = new THREE.Group(); g.position.set(it.x + 0.5, 0, it.y + 0.5); group.add(g);
      if (it.kind === 'key') { const m = new THREE.Mesh(G.keycard, new THREE.MeshBasicMaterial({ color: it.color === 'red' ? 0xff4a3a : it.color === 'blue' ? 0x4a8bff : 0xffd23f })); m.position.y = 0.35; g.add(m); g.userData.spin = m; }
      else if (it.kind === 'coin') { for (let k = 0; k < 2; k++) { const m = new THREE.Mesh(G.coin, new THREE.MeshLambertMaterial({ color: 0xffd23f, emissive: 0x5a4000 })); m.position.set(k * 0.1 - 0.05, 0.02 + k * 0.03, 0); g.add(m); } }
      else if (it.kind === 'uniform') { const m = new THREE.Mesh(G.uniform, new THREE.MeshLambertMaterial({ color: OUTFIT[it.faction]?.jacket ?? 0xffffff })); g.add(m); }
      else { const st = new THREE.Mesh(G.stand, vc); st.castShadow = true; g.add(st); const m = new THREE.Mesh(it.kind === 'goal' ? G.briefcase : G.folder, vc); m.position.y = 0.98; g.add(m); g.userData.spin = m; const gc = new THREE.Mesh(G.glassCase, new THREE.MeshStandardMaterial({ color: 0xbfe3f5, transparent: true, opacity: 0.18, roughness: 0.05, envMap: envTex, depthWrite: false })); g.add(gc); }
      if (it.kind === 'goal' || it.kind === 'optional') { const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: it.kind === 'goal' ? 0xffd23f : 0x7fd4ff, transparent: true, opacity: 0.7, depthWrite: false })); ring.position.y = 0.02; g.add(ring); g.userData.ring = ring; }
      return { it, g };
    });
    const terms = sim.terminals.map((tm) => {
      const g = new THREE.Group(); g.position.set(tm.x + 0.5, 0, tm.y + 0.5); g.rotation.y = faceRoom(sim, tm.x, tm.y); group.add(g);
      const body = new THREE.Mesh(G.terminal, vc); body.castShadow = true; g.add(body);
      const sc = new THREE.Mesh(G.screen, new THREE.MeshBasicMaterial({ color: 0x3fb8ff })); g.add(sc);
      return { tm, g, sc };
    });
    const cams = sim.cameras.map((c) => {
      const g = new THREE.Group(); g.position.set(c.x, 1.35, c.y); group.add(g);
      const m = new THREE.Mesh(G.camera, vc); g.add(m);
      const ledM = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: 0xff2a2a })); ledM.position.set(0.24, 0.07, 0); g.add(ledM);
      return { c, g, led: ledM, cone: makeCone(group) };
    });
    const lasers = sim.lasers.map((l) => {
      const dx = l.x1 - l.x0, dy = l.y1 - l.y0, len = Math.hypot(dx, dy);
      const m = new THREE.Group(); m.position.set((l.x0 + l.x1) / 2, 0, (l.y0 + l.y1) / 2); m.rotation.y = -Math.atan2(dy, dx); group.add(m);
      const beams = [];
      for (const hgt of [0.35, 0.75, 1.15]) {
        const core = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.025), new THREE.MeshBasicMaterial({ color: 0xff3a2a })); core.position.y = hgt; m.add(core);
        const glow = new THREE.Mesh(new THREE.BoxGeometry(len, 0.11, 0.11), new THREE.MeshBasicMaterial({ color: 0xff2a1a, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); glow.position.y = hgt; m.add(glow); beams.push(glow);
      }
      for (const s of [-1, 1]) { const em = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), new THREE.MeshLambertMaterial({ color: 0x2a2e36 })); em.position.set((s * len) / 2, 0.7, 0); m.add(em); }
      return { l, m, beams };
    });
    const exits = []; for (let i = 0; i < sim.N; i++) if (tile[i] === T.EXIT) { const r = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.42, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5cff9a, transparent: true, opacity: 0.8, depthWrite: false })); r.position.set((i % W) + 0.5, 0.03, ((i / W) | 0) + 0.5); group.add(r); exits.push(r); }
    // ---- people ----
    const player = K ? K.rig('agent') : buildPerson(people.agent, vc); group.add(player.root);
    const playerRigs = { agent: player };
    const pring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.46, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2fd3c0, transparent: true, opacity: 0.85, depthWrite: false })); pring.renderOrder = 4; group.add(pring);
    const guards = [];
    const noiseRings = Array.from({ length: 8 }, () => { const r = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); r.visible = false; r.userData.t = 9; group.add(r); return r; });
    const coins = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(G.coin, new THREE.MeshBasicMaterial({ color: 0xffd23f })); m.visible = false; group.add(m); return m; });
    const hiddenMark = new THREE.Sprite(new THREE.SpriteMaterial({ map: icons.hidden, depthTest: false, transparent: true, sizeAttenuation: false })); hiddenMark.scale.set(0.05, 0.05, 1); hiddenMark.center.set(0.5, 0); hiddenMark.renderOrder = 9; hiddenMark.visible = false; group.add(hiddenMark);
    V = { sim, group, floor, fmat, water, pring, doors, items, terms, cams, lasers, exits, player, playerRigs, playerOutfit: 'agent', guards, lamps, monitors, noiseRings, coins, hiddenMark, walk: 0, theme: L.theme };
    syncGuards();
    return V;
  }
  function syncGuards() {
    const sim = V.sim;
    while (V.guards.length < sim.guards.length) {
      const g = sim.guards[V.guards.length];
      const p = K ? K.rig(g.faction) : buildPerson(people[g.faction] || people.security, vc); V.group.add(p.root);
      const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: icons.q, depthTest: false, transparent: true, sizeAttenuation: false })); icon.scale.set(0.05, 0.05, 1); icon.center.set(0.5, 0); icon.renderOrder = 9; icon.visible = false; V.group.add(icon);
      V.guards.push({ p, icon, cone: makeCone(V.group), walk: Math.random() * 6, ko: 0 });
    }
  }
  function makeCone(group) {
    const RAYS = 30, geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((RAYS + 2) * 3), 3));
    geo.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(RAYS + 2), 1));
    const ix = []; for (let k = 1; k <= RAYS; k++) ix.push(0, k, k + 1); geo.setIndex(ix);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(1, 1, 1) }, uOpacity: { value: 0.3 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, uOpacity * vA); }',
    });
    const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 3; group.add(m);
    const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((RAYS + 3) * 3), 3));
    const edgeL = new THREE.Line(eg, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false })); edgeL.frustumCulled = false; edgeL.renderOrder = 4; m.add(edgeL);
    return { m, geo, mat, RAYS, eg, edgeL };
  }
  /** Rebuild a vision fan: rays march out until a wall or the edge of what the guard could make out in that light. */
  function fillCone(cone, x, y, hd, range, fov, near, color, opacity) {
    const sim = V.sim, P = cone.geo.attributes.position.array, Aa = cone.geo.attributes.aA.array, n = cone.RAYS;
    P[0] = x; P[1] = 0.05; P[2] = y; Aa[0] = 1;
    for (let k = 0; k <= n; k++) {
      const a = hd - fov + (2 * fov * k) / n, dx = Math.cos(a), dy = Math.sin(a);
      let d = 0;
      for (let s = 0.15; s <= range; s += 0.15) {
        const px = x + dx * s, py = y + dy * s, i = sim.at(Math.floor(px), Math.floor(py));
        if (i < 0) break;
        const t = sim.tile[i];
        if (t === T.WALL || t === T.VOID || t === T.PILLAR || t === T.CUPBOARD || t === T.DUCT || ((t === T.DOOR || t === T.LOCK) && !(sim.doors.get(i)?.open > 0))) break;
        if (s > Math.max(near, range * (0.5 + 0.5 * sim.light[i]))) break;
        d = s;
      }
      P[(k + 1) * 3] = x + dx * d; P[(k + 1) * 3 + 1] = 0.05; P[(k + 1) * 3 + 2] = y + dy * d; Aa[k + 1] = 0.35;
    }
    cone.geo.attributes.position.needsUpdate = true; cone.geo.attributes.aA.needsUpdate = true; cone.geo.computeBoundingSphere();
    cone.mat.uniforms.uColor.value.copy(color); cone.mat.uniforms.uOpacity.value = opacity;
    const E = cone.eg.attributes.position.array; E.set(P.subarray(0, 3), 0); for (let k = 1; k <= n + 1; k++) E.set(P.subarray(k * 3, k * 3 + 3), k * 3); E.set(P.subarray(0, 3), (n + 2) * 3);
    for (let k = 0; k < E.length; k += 3) E[k + 1] = 0.06;
    cone.eg.attributes.position.needsUpdate = true; cone.edgeL.material.color.copy(color); cone.edgeL.material.opacity = Math.min(0.7, opacity * 1.6);
  }
  function dispose() {
    if (!V) return;
    scene.remove(V.group);
    V.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); if (o.isSkinnedMesh) o.skeleton.dispose(); if (o.userData.kit) return; if (o.isMesh || o.isSprite) { if (o.geometry && !Object.values(G).includes(o.geometry) && !Object.values(people).some((p) => Object.values(p).includes(o.geometry))) o.geometry.dispose(); const ms = Array.isArray(o.material) ? o.material : [o.material]; for (const m of ms) if (m && m !== vc && !m.map?.isPainting) m.dispose(); } });
    V = null;
  }
  function poseP(P, x, y, hd, moving, phase, crouch, h = 0) {
    P.root.position.set(x, h, y); P.root.rotation.y = -hd;
    const sw = moving ? Math.sin(phase) * 0.6 * Math.min(1, moving) : 0;
    P.legL.rotation.z = sw; P.legR.rotation.z = -sw; P.armL.rotation.z = -sw * 0.8; P.armR.rotation.z = sw * 0.8;
    P.body.scale.y = crouch ? 0.62 : 1; P.body.position.y = moving ? Math.abs(Math.cos(phase)) * 0.03 : 0;
  }
  function setOutfit(P, kind) { const g = people[kind] || people.agent; P.torso.geometry = g.torso; P.head.geometry = g.head; P.legL.geometry = g.leg; P.legR.geometry = g.leg; P.armL.geometry = g.arm; P.armR.geometry = g.arm; }
  function update(dt, time, camera) {
    if (!V) return;
    const sim = V.sim, p = sim.player;
    syncGuards();
    // the agent
    if (V.playerOutfit !== (p.disguise || 'agent')) {
      V.playerOutfit = p.disguise || 'agent';
      if (K) { const was = V.player; V.player = V.playerRigs[V.playerOutfit] || (V.playerRigs[V.playerOutfit] = K.rig(V.playerOutfit)); if (was !== V.player) { was.root.visible = false; if (!V.player.root.parent) V.group.add(V.player.root); } }
      else setOutfit(V.player, V.playerOutfit);
    }
    if (K) {
      for (const ev of opts.events || []) {
        if (ev.type === 'take' || ev.type === 'drag') V.player.once('pick-up');
        else if (ev.type === 'takedown' || ev.type === 'throw' || ev.type === 'hackStart' || ev.type === 'terminal' || ev.type === 'stash' || ev.type === 'drop') V.player.once('interact-right');
      }
      const P = V.player; P.root.position.set(p.x, 0, p.y); P.root.rotation.y = -p.hd;
      if (sim.hack) P.play('interact-right', 1);
      else if (p.duct) P.play(p.moving > 0.05 ? 'crouch' : 'crouch', p.moving > 0.05 ? 1.4 : 0.3);
      else if (p.moving > 0.05) P.play(p.running ? 'sprint' : 'walk', p.running ? 1.25 : p.carry >= 0 ? 0.75 : 1.15);
      else P.play('idle', 1);
      P.update(dt);
    } else {
      V.walk += dt * (p.running ? 13 : p.carry >= 0 ? 6 : 8) * (p.moving ? 1 : 0);
      poseP(V.player, p.x, p.y, p.hd, p.moving, V.walk, p.duct || (!p.running && p.moving > 0.05 && false));
      if (p.duct) V.player.root.scale.set(1, 0.55, 1); else V.player.root.scale.set(1, 1, 1);
    }
    V.player.root.visible = !p.hidden;
    V.hiddenMark.visible = p.hidden; V.hiddenMark.position.set(p.x, 1.6, p.y);
    V.pring.position.set(p.x, 0.04, p.y); V.pring.material.opacity = p.hidden ? 0.35 : 0.85; V.pring.scale.setScalar(p.running ? 1.15 + 0.1 * Math.sin(time * 14) : 1);
    // guards
    sim.guards.forEach((g, k) => {
      const o = V.guards[k];
      if (K) {
        const P = o.p; P.root.position.set(g.x, 0, g.y); P.root.rotation.y = -g.hd; P.root.visible = !g.stashed;
        if (g.ko) P.play('die', 1, true); else if (g.moving) P.play(g.state === 'alert' || g.state === 'hunt' ? 'sprint' : 'walk', g.state === 'alert' || g.state === 'hunt' ? 1.1 : g.state === 'investigate' || g.state === 'distracted' ? 1.05 : 0.8); else P.play('idle', 1);
        if (P.root.visible) P.update(dt);
      } else o.walk += dt * (g.state === 'alert' ? 12 : g.state === 'hunt' ? 10 : 7) * (g.moving ? 1 : 0);
      if (g.ko) {
        o.ko = Math.min(1, o.ko + dt * 3);
        if (!K) { o.p.root.visible = !g.stashed; o.p.root.position.set(g.x, 0.12 * o.ko, g.y); o.p.root.rotation.set(0, -g.hd, -Math.PI / 2 * o.ko, 'YXZ'); }
        o.cone.m.visible = false; o.icon.visible = !g.stashed && !g.found; o.icon.material.map = icons.zz; o.icon.position.set(g.x, 0.6, g.y);
        return;
      }
      if (!K) poseP(o.p, g.x, g.y, g.hd, g.moving, o.walk, false);
      const st = g.state === 'alert' || g.state === 'hunt' ? 'alert' : g.state === 'suspicious' || g.state === 'investigate' || g.state === 'search' || g.meter > 0.05 ? 'sus' : 'calm';
      const c = FACTION_CONE[st];
      o.cone.m.visible = true;
      fillCone(o.cone, g.x, g.y, g.hd, 7.5, 0.72, 1.7, c, st === 'calm' ? 0.26 : st === 'sus' ? 0.36 : 0.42);
      o.icon.visible = st !== 'calm' || g.state === 'distracted';
      o.icon.material.map = st === 'alert' ? icons.bang : icons.q;
      const pulse = 1 + Math.sin(time * 10) * 0.08;
      o.icon.scale.set(0.05 * pulse, 0.05 * pulse, 1); o.icon.material.opacity = st === 'alert' ? 1 : clamp(0.4 + g.meter * 1.5, 0, 1);
      o.icon.position.set(g.x, 1.5, g.y);
    });
    // cameras
    for (const o of V.cams) {
      const c = o.c, off = sim.t < c.offUntil;
      o.g.rotation.y = -c.a;
      o.led.material.color.setHex(off ? 0x3a3a3a : c.meter > 0.05 ? 0xffd23f : (Math.sin(time * 6) > 0 ? 0xff2a2a : 0x6a1010));
      o.cone.m.visible = !off;
      if (!off) fillCone(o.cone, c.x, c.y, c.a, c.range, c.fov, 0, c.meter > 0.5 ? FACTION_CONE.alert : c.meter > 0.02 ? FACTION_CONE.sus : FACTION_CONE.calm, 0.3);
    }
    // doors swing open
    for (const o of V.doors) {
      const target = o.d.open > 0 ? 1 : 0; o.a += (target - o.a) * Math.min(1, dt * 10);
      o.pivot.rotation.y = (o.vertical ? -1 : 1) * o.a * 1.45;
      if (o.led) { const ok = o.d.unlocked || (o.d.lock && sim.player.keys.has(o.d.lock)); o.led.material.color.setHex(ok ? 0x5cff9a : o.lockC); }
    }
    for (const o of V.items) {
      o.g.visible = !o.it.taken;
      if (o.g.userData.spin) { o.g.userData.spin.rotation.y = time * 1.5; if (o.it.kind === 'key') o.g.userData.spin.position.y = 0.35 + Math.sin(time * 3) * 0.06; }
      if (o.g.userData.ring) { const k = 1 + 0.08 * Math.sin(time * 4); o.g.userData.ring.scale.set(k, 1, k); }
    }
    for (const o of V.terms) o.sc.material.color.setHex(o.tm.used ? 0x5cff9a : sim.hack && sim.hack.tm === o.tm ? (Math.sin(time * 20) > 0 ? 0xffffff : 0x3fb8ff) : Math.sin(time * 2 + o.tm.x) > 0.9 ? 0x9fe0ff : 0x3fb8ff);
    for (const o of V.monitors) o.material.color.setHSL(0.55, 0.8, 0.55 + Math.sin(time * 3 + o.position.x) * 0.06);
    for (const o of V.lasers) { o.m.visible = o.l.on; const f = 0.18 + Math.random() * 0.1; for (const b of o.beams) b.material.opacity = f; }
    for (const r of V.exits) { r.visible = sim.collected >= sim.needed; r.scale.setScalar(1 + 0.15 * Math.sin(time * 5)); }
    // noise rings and thrown coins
    for (const ev of opts.events || []) if (ev.type === 'noise') { const r = V.noiseRings.find((q) => q.userData.t > 1) || V.noiseRings[0]; r.userData = { t: 0, R: ev.r, kind: ev.kind }; r.position.set(ev.x, 0.06, ev.y); r.visible = true; r.material.color.setHex(ev.kind === 'coin' ? 0xffd23f : ev.kind === 'steps' ? 0xffffff : 0xff8a4c); }
    for (const r of V.noiseRings) { if (!r.visible) continue; r.userData.t += dt * 1.6; const k = r.userData.t; if (k > 1) { r.visible = false; continue; } r.scale.setScalar(Math.max(0.05, k * r.userData.R)); r.material.opacity = (1 - k) * (r.userData.kind === 'steps' ? 0.25 : 0.6); }
    V.coins.forEach((m, k) => { const c = sim.thrown[k]; m.visible = !!c; if (c) { const t = c.t / c.T; m.position.set(c.x0 + (c.x1 - c.x0) * t, 0.9 + Math.sin(Math.PI * t) * 1.2, c.y0 + (c.y1 - c.y0) * t); m.rotation.x = time * 20; } });
    if (V.water) V.water.position.y = -0.18 + Math.sin(time) * 0.01;
    void camera;
  }
  let opts = {};
  return {
    build, dispose, get V() { return V; },
    update(dt, time, camera, o) { opts = o || {}; update(dt, time, camera); },
    lampsNear(x, y, n) { if (!V) return []; return V.lamps.map(([lx, ly]) => [lx, ly, Math.hypot(lx - x, ly - y)]).sort((a, b) => a[2] - b[2]).slice(0, n); },
  };
}
function faceRoom(sim, x, y) {
  // turn a wall-side prop to face the open floor
  for (const [dx, dy, a] of [[0, 1, -Math.PI / 2], [1, 0, 0], [0, -1, Math.PI / 2], [-1, 0, Math.PI]]) { const i = sim.at(x + dx, y + dy); if (i >= 0 && sim.walkP(i)) return a; }
  return 0;
}
function makeIcons() {
  const make = (draw) => { const c = document.createElement('canvas'); c.width = 64; c.height = 72; const x = c.getContext('2d'); draw(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const bubble = (x, bg) => { x.fillStyle = bg; x.strokeStyle = '#111'; x.lineWidth = 4; x.beginPath(); x.moveTo(32, 70); x.lineTo(24, 56); x.lineTo(40, 56); x.closePath(); x.fill(); x.beginPath(); x.arc(32, 30, 26, 0, Math.PI * 2); x.fill(); x.stroke(); };
  const glyph = (x, s, c) => { x.fillStyle = c; x.font = 'bold 38px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 32, 32); };
  return {
    q: make((x) => { bubble(x, '#ffd23f'); glyph(x, '?', '#111'); }),
    bang: make((x) => { bubble(x, '#ff3a2a'); glyph(x, '!', '#fff'); }),
    zz: make((x) => { x.fillStyle = 'rgba(255,255,255,0.9)'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.fillText('z z', 32, 40); }),
    hidden: make((x) => { bubble(x, '#2fd3c0'); x.strokeStyle = '#111'; x.lineWidth = 5; x.beginPath(); x.arc(32, 24, 14, 0.2, Math.PI - 0.2); x.stroke(); }),
  };
}
function makePaintings() {
  const out = [];
  const pals = [['#1d3557', '#e63946', '#f1faee', '#a8dadc'], ['#2b2d42', '#ef8354', '#bfc0c0', '#4f5d75'], ['#264653', '#e9c46a', '#f4a261', '#2a9d8f'], ['#3d2c2e', '#d4a373', '#faedcd', '#ccd5ae'], ['#0b132b', '#5bc0be', '#fca311', '#e5e5e5'], ['#582f0e', '#a68a64', '#c2c5aa', '#333d29']];
  for (let k = 0; k < 6; k++) {
    const c = document.createElement('canvas'); c.width = 96; c.height = 72; const x = c.getContext('2d'), p = pals[k];
    x.fillStyle = p[0]; x.fillRect(0, 0, 96, 72);
    for (let s = 0; s < 7; s++) { x.fillStyle = p[1 + (s % 3)]; x.globalAlpha = 0.85; const r = ((k * 37 + s * 53) % 30) + 8; if ((k + s) % 3) { x.beginPath(); x.arc((k * 17 + s * 29) % 96, (k * 11 + s * 23) % 72, r, 0, Math.PI * 2); x.fill(); } else x.fillRect((k * 13 + s * 31) % 80, (k * 7 + s * 19) % 60, r * 1.4, r * 0.8); }
    x.globalAlpha = 1;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.isPainting = true; out.push(t);
  }
  return out;
}
void wrap;

/** Kenney models, ready to use: furniture placed by footprint, and animated people. */
function prepKit(kit) {
  // Kenney's flat colours and palette texture are matte: Lambert looks the same as their
  // PBR materials here and costs less per pixel on slow GPUs.
  const swap = new Map();
  kit.gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const conv = (m) => {
      if (!swap.has(m)) {
        const l = new THREE.MeshLambertMaterial({ name: m.name, color: m.color, map: m.map, transparent: m.transparent, opacity: m.opacity, side: m.side });
        if (m.name === 'lamp') { l.emissive = new THREE.Color(0xffe2a8); l.emissiveIntensity = 0.9; }
        if (m.name === 'glass') { l.transparent = true; l.opacity = 0.45; l.depthWrite = false; }
        swap.set(m, l);
      }
      return swap.get(m);
    };
    o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
  });
  const boxes = new Map();
  const bounds = (name) => {
    if (!boxes.has(name)) { const b = new THREE.Box3(); for (const { geometry } of kit.parts(name)) { geometry.computeBoundingBox(); b.union(geometry.boundingBox); } boxes.set(name, b); }
    return boxes.get(name);
  };
  const M = new THREE.Matrix4(), R = new THREE.Matrix4(), S = new THREE.Matrix4(), C = new THREE.Matrix4();
  // a matrix that stands the model on the floor at (x, y, z), centred on its footprint;
  // back > 0 pushes it that far (in tiles, minus half its depth) behind its facing, against a wall
  function place(name, x, y, z, ry, s, back = 0) {
    const b = bounds(name), cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
    if (back) { const d = (b.max.z - b.min.z) * s, k = back - d / 2 - 0.04; x -= Math.sin(ry) * k; z -= Math.cos(ry) * k; }
    C.makeTranslation(-cx, -b.min.y, -cz); S.makeScale(s, s, s); R.makeRotationY(ry);
    return new THREE.Matrix4().makeTranslation(x, y, z).multiply(R).multiply(S).multiply(C);
  }
  const clips = {};
  for (const n of ['idle', 'walk', 'sprint', 'crouch', 'interact-right', 'pick-up', 'die']) clips[n] = kit.clip('agent', n);
  /** One animated person: root (turned with -heading), play(clip, speed, hold) and once(clip). */
  function rig(kind) {
    const root = new THREE.Group(), model = kit.clone(KIT_PEOPLE[kind] || 'security');
    model.scale.setScalar(PERSON_S); model.rotation.y = Math.PI / 2; root.add(model);
    // the loader numbers repeated bone names (torso_1, …); the clips use the plain ones
    model.traverse((o) => { o.userData.kit = true; if (o.isBone) o.name = o.name.replace(/_\d+$/, ''); if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
    const mixer = new THREE.AnimationMixer(model), acts = {};
    const act = (n) => acts[n] || (acts[n] = mixer.clipAction(clips[n]));
    let oneShot = null;
    const r = {
      root, cur: null, mixer,
      play(n, speed = 1, hold = false) {
        if (oneShot && n !== 'die') { if (oneShot.isRunning()) return; oneShot = null; r.cur = null; }
        const a = act(n); a.timeScale = speed;
        if (r.cur === n) return;
        if (hold) { a.reset(); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
        const prev = r.cur && acts[r.cur]; a.enabled = true; a.setEffectiveWeight(1); a.play();
        if (prev && prev !== a) prev.crossFadeTo(a, 0.18, false); else a.reset().play();
        r.cur = n;
      },
      once(n) {
        const a = act(n); a.reset(); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = false; a.timeScale = 1.4; a.enabled = true; a.setEffectiveWeight(1); a.play();
        const prev = r.cur && acts[r.cur]; if (prev && prev !== a) prev.crossFadeTo(a, 0.12, false);
        oneShot = a; r.cur = n;
      },
      update(dt) { mixer.update(dt); },
    };
    r.play('idle');
    return r;
  }
  return { place, rig };
}
