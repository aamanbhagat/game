// Voxel grids built in code, and a mesher that turns them into one
// BufferGeometry per model: hidden faces culled, per-voxel colour noise and
// baked ambient occlusion at voxel contacts (and against the ground).
import * as THREE from 'three';
import { hash4 } from './util.js';

export class Vox {
  constructor(w, h, d) { this.w = w; this.h = h; this.d = d; this.c = new Int32Array(w * h * d).fill(-1); }
  i(x, y, z) { return x + this.w * (z + this.d * y); }
  in(x, y, z) { return x >= 0 && y >= 0 && z >= 0 && x < this.w && y < this.h && z < this.d; }
  set(x, y, z, col) { x |= 0; y |= 0; z |= 0; if (this.in(x, y, z)) this.c[this.i(x, y, z)] = col; return this; }
  get(x, y, z) { return this.in(x, y, z) ? this.c[this.i(x, y, z)] : -1; }
  /** Fill [x0,x1) × [y0,y1) × [z0,z1). col may be a function (x,y,z) → colour or -1. */
  box(x0, y0, z0, x1, y1, z1, col) {
    for (let y = Math.max(0, y0 | 0); y < Math.min(this.h, y1); y++)
      for (let z = Math.max(0, z0 | 0); z < Math.min(this.d, z1); z++)
        for (let x = Math.max(0, x0 | 0); x < Math.min(this.w, x1); x++) {
          const v = typeof col === 'function' ? col(x, y, z) : col;
          if (v !== undefined && v !== null) this.c[this.i(x, y, z)] = v;
        }
    return this;
  }
  /** Hollow box: walls only (floor and roof left to the caller). */
  walls(x0, y0, z0, x1, y1, z1, col) {
    return this.box(x0, y0, z0, x1, y1, z1, (x, y, z) => (x === x0 || x === x1 - 1 || z === z0 || z === z1 - 1 ? (typeof col === 'function' ? col(x, y, z) : col) : undefined));
  }
  ellipsoid(cx, cy, cz, rx, ry, rz, col) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let z = Math.floor(cz - rz); z <= cz + rz; z++)
        for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
          const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, dz = (z + 0.5 - cz) / rz;
          if (dx * dx + dy * dy + dz * dz <= 1 && this.in(x, y, z)) { const v = typeof col === 'function' ? col(x, y, z) : col; if (v !== undefined && v !== null) this.c[this.i(x, y, z)] = v; }
        }
    return this;
  }
  cyl(cx, cz, r, y0, y1, col, axis = 'y') {
    if (axis === 'y') {
      for (let y = y0; y < y1; y++) for (let z = Math.floor(cz - r); z <= cz + r; z++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const dx = x + 0.5 - cx, dz = z + 0.5 - cz; if (dx * dx + dz * dz <= r * r) this.set(x, y, z, typeof col === 'function' ? col(x, y, z) : col);
      }
    }
    return this;
  }
}

const AO = [0.52, 0.7, 0.86, 1];
const tmpC = new THREE.Color();

/**
 * Mesh a voxel grid. Origin at bottom centre. Faces with the same colour and
 * no occlusion gradient are merged into larger quads (greedy meshing).
 * opts.noise: per-voxel brightness noise (small props); big models (opts.rows)
 * get gentle per-row noise instead so walls still merge.
 * Returns an indexed geometry with position, normal and (linear) vertex colour,
 * plus userData {palette, w, h, d, voxels}.
 */
export function meshVox(v, size, opts = {}) {
  const { w, h, d, c } = v;
  const rows = opts.rows ?? true;
  const noise = opts.noise ?? (rows ? 0 : 0.06), ground = opts.ground !== false, cx = opts.cx ?? w / 2, cz = opts.cz ?? d / 2, cy = opts.cy ?? 0;
  const D = [w, h, d];
  const solid = (x, y, z) => (y < 0 ? ground : v.get(x, y, z) >= 0);
  const pos = [], nrm = [], col = [], idx = [];
  const counts = new Map();
  for (let i = 0; i < c.length; i++) if (c[i] >= 0) counts.set(c[i], (counts.get(c[i]) || 0) + 1);
  const lin = new Map();
  const toLin = (hex) => { let l = lin.get(hex); if (!l) { tmpC.setHex(hex); l = [tmpC.r, tmpC.g, tmpC.b]; lin.set(hex, l); } return l; };
  const p = [0, 0, 0], q = [0, 0, 0], e = [0, 0, 0];
  let vi = 0;
  for (let a = 0; a < 3; a++) {
    const u = (a + 1) % 3, w2 = (a + 2) % 3, NU = D[u], NV = D[w2];
    const mC = new Int32Array(NU * NV), mA = new Int32Array(NU * NV);
    for (let s = -1; s <= 1; s += 2) {
      for (let sl = 0; sl < D[a]; sl++) {
        mC.fill(0);
        for (let iv = 0; iv < NV; iv++) for (let iu = 0; iu < NU; iu++) {
          p[a] = sl; p[u] = iu; p[w2] = iv;
          const hex = v.get(p[0], p[1], p[2]);
          if (hex < 0) continue;
          e[0] = p[0]; e[1] = p[1]; e[2] = p[2]; e[a] += s;
          if (solid(e[0], e[1], e[2])) continue;
          let ao = 0;
          for (let k = 0; k < 4; k++) {
            const cu = k === 1 || k === 2 ? 1 : 0, cv = k >= 2 ? 1 : 0;
            q[0] = e[0]; q[1] = e[1]; q[2] = e[2];
            const du = cu ? 1 : -1, dv = cv ? 1 : -1;
            q[u] += du; const s1 = solid(q[0], q[1], q[2]) ? 1 : 0;
            q[w2] += dv; const cr = solid(q[0], q[1], q[2]) ? 1 : 0;
            q[u] -= du; const s2 = solid(q[0], q[1], q[2]) ? 1 : 0;
            ao |= (s1 && s2 ? 0 : 3 - (s1 + s2 + cr)) << (k * 2);
          }
          const nh = rows ? hash4(p[1], hex, 3) : hash4(p[0], p[1], p[2], hex);
          const nf = 1 + ((nh & 255) / 255 - 0.5) * 2 * noise;
          const base = toLin(hex);
          const r8 = Math.min(255, Math.round(base[0] * nf * 255)), g8 = Math.min(255, Math.round(base[1] * nf * 255)), b8 = Math.min(255, Math.round(base[2] * nf * 255));
          mC[iu + iv * NU] = ((r8 << 16) | (g8 << 8) | b8) + 1; mA[iu + iv * NU] = ao;
        }
        // greedy merge of uniform cells (all four corners unoccluded alike)
        for (let iv = 0; iv < NV; iv++) for (let iu = 0; iu < NU; ) {
          const k0 = mC[iu + iv * NU];
          if (!k0) { iu++; continue; }
          const a0 = mA[iu + iv * NU], c0 = a0 & 3, c1 = (a0 >> 2) & 3, c2 = (a0 >> 4) & 3, c3 = (a0 >> 6) & 3;
          // merge along u only if the occlusion does not change along u, and likewise for v
          const canU = c0 === c1 && c3 === c2, canV = c0 === c3 && c1 === c2;
          let ww = 1, hh = 1;
          if (canU) while (iu + ww < NU && mC[iu + ww + iv * NU] === k0 && mA[iu + ww + iv * NU] === a0) ww++;
          if (canV) grow: while (iv + hh < NV) { for (let t = 0; t < ww; t++) if (mC[iu + t + (iv + hh) * NU] !== k0 || mA[iu + t + (iv + hh) * NU] !== a0) break grow; hh++; }
          for (let y2 = 0; y2 < hh; y2++) for (let x2 = 0; x2 < ww; x2++) mC[iu + x2 + (iv + y2) * NU] = 0;
          const rgb = k0 - 1, aoL = [a0 & 3, (a0 >> 2) & 3, (a0 >> 4) & 3, (a0 >> 6) & 3];
          const corners = s > 0 ? [0, 1, 2, 3] : [0, 3, 2, 1];
          for (const k of corners) {
            const cu = k === 1 || k === 2 ? ww : 0, cv = k >= 2 ? hh : 0;
            p[a] = sl + (s > 0 ? 1 : 0); p[u] = iu + cu; p[w2] = iv + cv;
            const f = AO[aoL[k]];
            pos.push((p[0] - cx) * size, (p[1] - cy) * size, (p[2] - cz) * size);
            nrm.push(a === 0 ? s * 127 : 0, a === 1 ? s * 127 : 0, a === 2 ? s * 127 : 0);
            col.push(((rgb >> 16) & 255) * f, ((rgb >> 8) & 255) * f, (rgb & 255) * f);
          }
          const A0 = aoL[corners[0]], A1 = aoL[corners[1]], A2 = aoL[corners[2]], A3 = aoL[corners[3]];
          if (A0 + A2 < A1 + A3) idx.push(vi + 1, vi + 2, vi + 3, vi + 1, vi + 3, vi);
          else idx.push(vi, vi + 1, vi + 2, vi, vi + 2, vi + 3);
          vi += 4; iu += ww;
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(nrm), 3, true));
  g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(col), 3, true));
  g.setIndex(vi > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
  g.computeBoundingSphere(); g.computeBoundingBox();
  const palette = [...counts.entries()].sort((a2, b2) => b2[1] - a2[1]).slice(0, 6).map((x2) => x2[0]);
  g.userData = { palette, w: w * size, h: h * size, d: d * size, voxels: [...counts.values()].reduce((s2, n) => s2 + n, 0) };
  return g;
}

/** Shift a hex colour's brightness (k < 1 darker). */
export function shade(hex, k) {
  const r = Math.min(255, Math.round(((hex >> 16) & 255) * k)), g = Math.min(255, Math.round(((hex >> 8) & 255) * k)), b = Math.min(255, Math.round((hex & 255) * k));
  return (r << 16) | (g << 8) | b;
}
export function mix(h1, h2, t) {
  const r = Math.round(((h1 >> 16) & 255) * (1 - t) + ((h2 >> 16) & 255) * t), g = Math.round(((h1 >> 8) & 255) * (1 - t) + ((h2 >> 8) & 255) * t), b = Math.round((h1 & 255) * (1 - t) + (h2 & 255) * t);
  return (r << 16) | (g << 8) | b;
}
