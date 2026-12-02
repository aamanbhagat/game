// Every prop in the seaside town, built voxel by voxel in code.
// Each entry: build() → { v: Vox, s: voxel size }, plus game data:
//   tier (crab size needed to break it, 1–6), hp (swipes at that tier),
//   value (score and growth), tag (for bonus goals), solid (blocks a crab too small).
import { Vox, meshVox, shade, mix } from './vox.js';
import { hash4 } from './util.js';

const WHITE = 0xf7f3ea, DARK = 0x3a3f4b, GLASS = 0x8fd0ec, GLASS2 = 0x6fb3d9, WOOD = 0xc08a55, WOOD2 = 0x9c6a3c;
const LEAF = [0x4fae4a, 0x5fbf52, 0x3f9a41], TRUNK = 0x8c5f38;
const h3 = (x, y, z) => hash4(x, y, z, 77) & 255;

function umbrella(a, b) {
  const v = new Vox(11, 12, 11);
  v.box(5, 0, 5, 6, 10, 6, WHITE);
  for (let y = 7; y <= 10; y++) {
    const r = [5.6, 4.6, 3.3, 1.8][y - 7], r0 = y === 7 ? 3.8 : -1;
    for (let z = 0; z < 11; z++) for (let x = 0; x < 11; x++) {
      const dx = x - 5, dz = z - 5, dd = Math.hypot(dx, dz);
      if (dd <= r && dd >= r0) { const sec = Math.floor(((Math.atan2(dz, dx) + Math.PI) / (Math.PI * 2)) * 8 + 0.5) % 2; v.set(x, y, z, sec ? a : b); }
    }
  }
  v.set(5, 11, 5, a);
  return { v, s: 0.12 };
}
function deckchair(a) {
  const v = new Vox(6, 5, 11);
  v.box(0, 0, 1, 1, 2, 2, WOOD); v.box(5, 0, 1, 6, 2, 2, WOOD); v.box(0, 0, 8, 1, 2, 9, WOOD); v.box(5, 0, 8, 6, 2, 9, WOOD);
  for (let z = 0; z < 11; z++) { const y = z < 6 ? 1 : Math.min(4, 1 + ((z - 5) * 0.7) | 0); v.box(0, y, z, 6, y + 1, z + 1, (x) => (x === 0 || x === 5 ? WOOD : x % 2 ? a : WHITE)); }
  return { v, s: 0.12 };
}
function sandcastle() {
  const S = 0xe9c97c, S2 = 0xdcb768;
  const v = new Vox(9, 7, 9);
  v.box(1, 0, 1, 8, 3, 8, (x, y, z) => ((x + z + y) % 3 ? S : S2));
  for (const [x, z] of [[0, 0], [6, 0], [0, 6], [6, 6]]) { v.box(x, 0, z, x + 3, 5, z + 3, S); v.set(x, 5, z, S2); v.set(x + 2, 5, z + 2, S2); v.set(x + 2, 5, z, S2); v.set(x, 5, z + 2, S2); }
  v.box(4, 3, 4, 5, 6, 5, WHITE); v.box(5, 5, 4, 7, 7, 5, 0xe8453c);
  v.box(3, 0, 8, 6, 2, 9, -1); v.box(4, 0, 8, 5, 2, 9, 0xb08848);
  return { v, s: 0.12 };
}
function iceCart(a, b) {
  const v = new Vox(12, 15, 7);
  v.box(1, 2, 0, 11, 7, 7, (x, y) => (y === 6 ? b : y === 2 ? shade(a, 0.85) : x % 3 === 0 ? WHITE : a));
  v.box(0, 0, 1, 2, 2, 3, DARK); v.box(0, 0, 4, 2, 2, 6, DARK); v.box(10, 0, 1, 12, 2, 3, DARK); v.box(10, 0, 4, 12, 2, 6, DARK);
  v.box(6, 7, 3, 7, 12, 4, WHITE);
  for (let y = 11; y <= 13; y++) { const r = [5.2, 3.8, 2][y - 11]; for (let z = 0; z < 7; z++) for (let x = 0; x < 12; x++) { const d = Math.hypot(x - 6, (z - 3) * 1.6); if (d <= r && (y > 11 || d > 3.2)) v.set(x, y, z, Math.floor(Math.atan2(z - 3, x - 6) * 2.5 + 9) % 2 ? b : WHITE); } }
  v.box(3, 7, 2, 4, 9, 3, 0xd9a45b); v.set(3, 9, 2, 0xf6b7c9); v.box(8, 7, 2, 9, 9, 3, 0xd9a45b); v.set(8, 9, 2, 0x9fe0c4);
  return { v, s: 0.12 };
}
function palm(seed) {
  const v = new Vox(17, 26, 17);
  const lean = (seed & 1 ? 1 : -1) * 0.12;
  let tx = 8, tz = 8;
  for (let y = 0; y < 20; y++) { tx = 8 + Math.round(y * y * lean * 0.05); v.box(tx - 1, y, tz - 1, tx + 1, y + 1, tz + 1, y % 3 === 0 ? 0xb07e4e : TRUNK); }
  const top = 20;
  v.box(tx - 1, top, tz - 1, tx + 1, top + 1, tz + 1, 0x7a5230);
  v.set(tx - 1, top - 1, tz, 0x6b4426); v.set(tx, top - 1, tz - 1, 0x6b4426);
  for (let f = 0; f < 6; f++) {
    const ang = f * (Math.PI / 3) + seed * 0.3, ca = Math.cos(ang), sa = Math.sin(ang);
    for (let i = 0; i < 8; i++) {
      const x = Math.round(tx - 0.5 + ca * i), z = Math.round(tz - 0.5 + sa * i), y = top + 1 + Math.round(1.6 - (i - 2.5) * (i - 2.5) * 0.18);
      const c = i % 2 ? LEAF[0] : LEAF[1];
      v.set(x, y, z, c); if (i > 1 && i < 7) { v.set(x + Math.round(-sa), y - 1, z + Math.round(ca), LEAF[2]); v.set(x - Math.round(-sa), y - 1, z - Math.round(ca), LEAF[2]); }
    }
  }
  v.set(tx, top + 2, tz, LEAF[1]); v.set(tx - 1, top + 2, tz - 1, LEAF[0]);
  return { v, s: 0.15 };
}
function boat(a) {
  const v = new Vox(8, 4, 17);
  for (let z = 0; z < 17; z++) { const hw = z < 3 ? [1, 2, 3][z] : z > 13 ? 3.6 - (z - 13) * 0.4 : 4; for (let x = 0; x < 8; x++) { const dx = Math.abs(x + 0.5 - 4); if (dx <= hw) for (let y = 0; y < 4; y++) { const edge = dx > hw - 1 || y === 0; if (edge) v.set(x, y, z, y === 3 ? WHITE : y === 2 ? a : 0xf2efe8); else if (y === 1) v.set(x, y, z, WOOD); } } }
  v.box(1, 2, 7, 7, 3, 8, WOOD2); v.box(1, 2, 12, 7, 3, 13, WOOD2);
  return { v, s: 0.15 };
}
function lifeguardTower() {
  const R = 0xe2463a;
  const v = new Vox(12, 23, 12);
  for (const [x, z] of [[1, 1], [9, 1], [1, 9], [9, 9]]) v.box(x, 0, z, x + 2, 12, z + 2, WHITE);
  v.box(1, 5, 1, 11, 6, 2, WHITE); v.box(1, 5, 10, 11, 6, 11, WHITE);
  v.box(0, 12, 0, 12, 13, 12, WOOD);
  v.walls(1, 13, 1, 11, 19, 11, (x, y, z) => (y >= 15 && y <= 17 && ((z === 10 && x > 2 && x < 9) || (x === 1 && z > 3 && z < 8) || (x === 10 && z > 3 && z < 8)) ? GLASS : R));
  v.box(0, 19, 0, 12, 20, 12, WHITE); v.box(2, 20, 2, 10, 21, 10, WHITE);
  v.box(5, 21, 5, 6, 23, 6, DARK); v.box(6, 22, 5, 8, 23, 6, 0xffd23f);
  for (let y = 1; y < 12; y += 2) v.box(4, y, 11, 8, y + 1, 12, WOOD2);
  return { v, s: 0.15 };
}
function beachHut(a) {
  const v = new Vox(12, 17, 11);
  v.box(0, 0, 0, 12, 1, 11, WOOD2);
  v.walls(1, 1, 1, 11, 11, 10, (x, y, z) => (z === 9 && x >= 4 && x <= 7 && y < 8 ? (x === 4 || x === 7 ? WHITE : shade(a, 0.75)) : (x + (z === 1 || z === 9 ? 0 : z)) % 2 ? WHITE : a));
  for (let k = 0; k < 7; k++) v.box(k, 11 + k, 0, 12 - k, 12 + k, 11, k % 2 ? 0xfaf6ee : shade(a, 0.8));
  v.box(5, 9, 10, 7, 10, 11, 0xffd23f);
  return { v, s: 0.15 };
}
function lighthouse() {
  const R = 0xe0433a, W = 0xf8f4ec;
  const v = new Vox(17, 74, 17);
  v.cyl(8.5, 8.5, 8.4, 0, 4, (x, y, z) => (h3(x, y, z) % 3 ? 0x9a9a95 : 0x86867f));
  for (let y = 4; y < 56; y++) { const r = 6.6 - (y - 4) * 0.035; v.cyl(8.5, 8.5, r, y, y + 1, Math.floor((y - 4) / 9) % 2 ? R : W); }
  v.cyl(8.5, 8.5, 2, 6, 10, 0x4b3a2c);
  for (let i = 0; i < 4; i++) v.box(7, 18 + i * 10, 2, 10, 21 + i * 10, 3, GLASS2);
  v.cyl(8.5, 8.5, 6.2, 56, 58, DARK);
  v.cyl(8.5, 8.5, 6.4, 58, 59, (x, y, z) => ((x + z) % 2 ? DARK : -1));
  v.cyl(8.5, 8.5, 3.6, 58, 65, (x, y, z) => { const a = Math.atan2(z - 8, x - 8); return Math.floor(a * 2.6 + 9) % 3 === 0 ? DARK : 0xfff1a0; });
  v.cyl(8.5, 8.5, 2, 59, 64, 0xffe25a);
  for (let y = 65; y < 72; y++) v.cyl(8.5, 8.5, 4.4 - (y - 65) * 0.62, y, y + 1, R);
  v.box(8, 72, 8, 9, 74, 9, DARK);
  return { v, s: 0.3 };
}
function rock(seed) {
  const v = new Vox(8, 5, 7);
  v.ellipsoid(4, 1, 3.5, 4, 4, 3.5, (x, y, z) => { const k = hash4(x, y, z, seed) & 255; return k < 20 ? -1 : k < 120 ? 0x9b9b96 : k < 200 ? 0x8a8a84 : 0xaeaea7; });
  return { v, s: 0.3 };
}
function bench() {
  const v = new Vox(13, 7, 5);
  for (const x of [1, 11]) { v.box(x, 0, 1, x + 1, 3, 4, DARK); v.box(x, 3, 3, x + 1, 6, 4, DARK); }
  v.box(0, 3, 0, 13, 4, 4, (x, y, z) => (z % 2 ? WOOD : 0xd29b61));
  v.box(0, 5, 4, 13, 6, 5, WOOD); v.box(0, 6, 4, 13, 7, 5, 0xd29b61);
  return { v, s: 0.12 };
}
function lamp() {
  const P = 0x2f6f73;
  const v = new Vox(5, 22, 5);
  v.box(1, 0, 1, 4, 2, 4, P); v.box(2, 2, 2, 3, 18, 3, P);
  v.box(1, 18, 1, 4, 19, 4, P); v.box(1, 19, 1, 4, 21, 4, 0xfff0a8); v.box(1, 21, 1, 4, 22, 4, P);
  return { v, s: 0.12 };
}
function bin(a) {
  const v = new Vox(5, 8, 5);
  v.box(0, 0, 0, 5, 6, 5, (x, y, z) => ((x + z) % 2 && y < 5 ? shade(a, 0.88) : a)); v.box(1, 6, 1, 4, 7, 4, shade(a, 0.8)); v.set(2, 7, 2, DARK);
  return { v, s: 0.12 };
}
function stall(a, b) {
  const v = new Vox(14, 17, 10);
  v.box(0, 0, 0, 14, 6, 10, (x, y, z) => (y === 5 ? WOOD : (x + z) % 4 === 0 ? shade(b, 0.9) : b));
  v.box(1, 6, 1, 3, 12, 3, WOOD2); v.box(11, 6, 1, 13, 12, 3, WOOD2); v.box(1, 6, 7, 3, 12, 9, WOOD2); v.box(11, 6, 7, 13, 12, 9, WOOD2);
  for (let k = 0; k < 4; k++) v.box(-1 + k, 12 + k, -1 + k, 15 - k, 13 + k, 11 - k, (x) => (x % 4 < 2 ? a : WHITE));
  v.box(3, 6, 2, 5, 8, 4, 0xffd23f); v.box(7, 6, 3, 9, 9, 5, 0xf26b8a); v.box(10, 6, 2, 11, 7, 4, 0x6fd3e8);
  v.box(4, 9, 9, 10, 11, 10, WHITE);
  return { v, s: 0.15 };
}
function fence(a) {
  const v = new Vox(17, 7, 1);
  v.box(0, 1, 0, 17, 4, 1, (x, y) => (y === 3 ? shade(a, 0.92) : a));
  for (let x = 0; x < 17; x += 3) { v.box(x, 0, 0, x + 1, 1, 1, shade(a, 0.85)); v.box(x, 4, 0, x + 1, 6, 1, a); v.set(x, 6, 0, shade(a, 0.95)); }
  return { v, s: 0.12 };
}
function hedge(seed) {
  const v = new Vox(14, 6, 5);
  v.box(0, 0, 0, 14, 6, 5, (x, y, z) => { const k = hash4(x >> 1, y, z >> 1, seed) & 255; if (y === 5 && (x === 0 || x === 13 || z === 0 || z === 4) && k < 160) return -1; return y >= 4 ? (k < 90 ? 0x5cbc55 : 0x4caf4b) : k < 60 ? 0x3c943f : 0x449f45; });
  return { v, s: 0.15 };
}
function bush(seed) {
  const v = new Vox(8, 6, 8);
  v.ellipsoid(4, 1.5, 4, 4, 4.5, 4, (x, y, z) => { const k = hash4(x >> 1, y >> 1, z >> 1, seed) & 255; return k < 14 ? [0xf47fa4, 0xffd94f, 0xffffff][seed % 3] : k < 120 ? 0x48a947 : 0x58b852; });
  return { v, s: 0.15 };
}
function tree(kind, seed) {
  const v = new Vox(14, 22, 14);
  v.box(6, 0, 6, 8, 9, 8, TRUNK); v.set(5, 0, 6, TRUNK); v.set(8, 0, 7, TRUNK);
  if (kind === 'pine') {
    for (let y = 5; y < 21; y++) { const r = 6.4 - ((y - 5) % 5) * 0.9 - (y - 5) * 0.22; v.cyl(7, 7, Math.max(0.8, r), y, y + 1, (x, yy, z) => ((yy - 5) % 5 === 0 ? 0x2a7340 : h3(x >> 2, yy >> 1, z >> 2) < 90 ? 0x2f7d45 : 0x37904f)); }
  } else {
    const cols = kind === 'blossom' ? [0xf6a5c0, 0xf9c0d4, 0xe98aae] : LEAF;
    v.ellipsoid(7, 13, 7, 6.2, 5.6, 6.2, (x, y, z) => { const k = hash4(x >> 1, y >> 1, z >> 1, seed) & 255; return y > 14 ? (k < 120 ? cols[1] : cols[0]) : k < 90 ? cols[2] : cols[0]; });
    v.ellipsoid(4, 11, 9, 3, 3, 3, cols[0]);
  }
  return { v, s: 0.15 };
}
function flowers(seed) {
  const v = new Vox(12, 3, 8);
  v.box(0, 0, 0, 12, 1, 8, (x, y, z) => (x === 0 || z === 0 || x === 11 || z === 7 ? 0xb98d5a : 0x7a5434));
  const C = [0xf2546e, 0xffd23f, 0xffffff, 0xb27ce0, 0xff8f3f];
  for (let z = 1; z < 7; z++) for (let x = 1; x < 11; x++) { const k = hash4(x, z, seed); if (k % 3 === 0) { v.set(x, 1, z, 0x4caf4b); if (k % 2) v.set(x, 2, z, C[k % 5]); } }
  return { v, s: 0.12 };
}
function mailbox(a) {
  const v = new Vox(4, 10, 6);
  v.box(1, 0, 2, 3, 6, 4, WOOD2); v.box(0, 6, 0, 4, 9, 6, a); v.box(1, 9, 0, 3, 10, 6, a); v.box(4, 7, 4, 4, 10, 5, 0xe8453c);
  return { v, s: 0.12 };
}
function car(a, style) {
  const v = new Vox(9, 9, 19);
  const top = style === 'police' ? WHITE : style === 'taxi' ? a : shade(a, 1.08);
  v.box(0, 1, 0, 9, 4, 19, (x, y, z) => (y === 1 ? shade(a, 0.8) : style === 'police' && y === 3 && z > 4 && z < 15 ? 0x2f5fc4 : a));
  v.box(1, 4, 5, 8, 7, 14, (x, y, z) => (y === 6 ? top : (z === 5 || z === 13 || x === 1 || x === 7) && y >= 4 ? (z === 5 || z === 13 ? GLASS : x === 1 || x === 7 ? (z === 9 ? top : GLASS2) : top) : top));
  v.box(1, 7, 6, 8, 8, 13, top);
  for (const z of [3, 14]) { v.box(0, 0, z, 1, 2, z + 3, 0x2a2d35); v.box(8, 0, z, 9, 2, z + 3, 0x2a2d35); }
  v.set(1, 3, 18, 0xfff3b0); v.set(7, 3, 18, 0xfff3b0); v.set(1, 3, 0, 0xe8453c); v.set(7, 3, 0, 0xe8453c);
  v.box(2, 2, 18, 7, 3, 19, 0xcfd3d8); v.box(2, 2, 0, 7, 3, 1, 0xcfd3d8);
  if (style === 'police') { v.box(2, 8, 9, 4, 9, 11, 0xff3b3b); v.box(5, 8, 9, 7, 9, 11, 0x3b7bff); v.box(4, 8, 9, 5, 9, 11, WHITE); }
  if (style === 'taxi') { v.box(3, 8, 9, 6, 9, 10, 0xffffff); }
  return { v, s: 0.15 };
}
function van(a) {
  const v = new Vox(9, 12, 22);
  v.box(0, 1, 0, 9, 10, 22, (x, y, z) => (y === 1 ? shade(a, 0.8) : y === 5 && z < 17 ? WHITE : z >= 18 && y >= 6 ? (z === 21 || x === 0 || x === 8 ? GLASS : a) : a));
  v.box(0, 6, 18, 9, 10, 22, (x, y, z) => (y === 9 ? a : z === 21 ? GLASS : x === 0 || x === 8 ? GLASS2 : a));
  v.box(1, 10, 1, 8, 11, 17, shade(a, 0.9));
  for (const z of [3, 16]) { v.box(0, 0, z, 1, 2, z + 3, 0x2a2d35); v.box(8, 0, z, 9, 2, z + 3, 0x2a2d35); }
  v.set(1, 3, 21, 0xfff3b0); v.set(7, 3, 21, 0xfff3b0);
  return { v, s: 0.15 };
}
function shed(a, roof) {
  const v = new Vox(16, 15, 13);
  v.box(0, 0, 0, 16, 1, 13, 0x9a9a92);
  v.walls(1, 1, 1, 15, 9, 12, (x, y, z) => (z === 11 && x >= 6 && x <= 9 && y < 8 ? shade(a, 0.7) : x === 1 && y > 3 && y < 7 && z > 4 && z < 8 ? GLASS : x % 2 ? a : shade(a, 0.9)));
  for (let k = 0; k < 6; k++) v.box(0, 9 + k, k, 16, 10 + k, 13 - k, k % 2 ? roof : shade(roof, 0.88));
  v.set(10, 4, 12, 0xffd23f);
  return { v, s: 0.15 };
}
function pool() {
  const v = new Vox(14, 2, 22);
  v.box(0, 0, 0, 14, 1, 22, (x, y, z) => (x === 0 || z === 0 || x === 13 || z === 21 ? 0xeeece4 : (x === 1 || z === 1 || x === 12 || z === 20) ? 0x7fd5e6 : 0x58c4dd));
  v.box(11, 1, 2, 12, 2, 3, 0xbfc5cc); v.box(11, 1, 4, 12, 2, 5, 0xbfc5cc);
  return { v, s: 0.25 };
}
function house(wall, roof, seed) {
  const v = new Vox(22, 18, 18);
  const trim = WHITE, door = shade(roof, 0.75);
  v.box(1, 0, 1, 21, 1, 17, shade(wall, 0.85));
  v.walls(2, 1, 2, 20, 10, 16, (x, y, z) => {
    const front = z === 15, back = z === 2, side = x === 2 || x === 19;
    if (front && x >= 10 && x <= 11 && y <= 4) return door;
    if (front && (x === 9 || x === 12) && y <= 5) return trim;
    const wy = (y >= 2 && y <= 3) || (y >= 6 && y <= 7);
    if ((front || back) && wy && (x % 5 === 3 || x % 5 === 4) && !(front && x >= 9 && x <= 12 && y < 6)) return GLASS;
    if (side && wy && (z % 5 === 3 || z % 5 === 4)) return GLASS;
    if (y === 5) return shade(wall, 0.93);
    return wall;
  });
  v.box(3, 9, 3, 19, 10, 15, shade(wall, 0.9));
  for (let k = 0; k < 8; k++) v.box(0, 10 + k, k, 22, 11 + k, 18 - k, (x) => (x === 0 || x === 21 ? shade(roof, 0.7) : k % 2 ? roof : shade(roof, 0.88)));
  v.box(2, 10, 8, 20, 17, 10, (x, y, z) => (x === 2 || x === 19 ? wall : undefined));
  for (let y = 10; y < 17; y++) for (let z = 1; z < 17; z++) { if (y - 10 < Math.min(z, 17 - z)) { v.set(2, y, z, wall); v.set(19, y, z, wall); } }
  const cx = seed & 1 ? 5 : 15;
  v.box(cx, 13, 5, cx + 2, 18, 7, 0xa45a42);
  v.box(9, 4, 16, 13, 5, 18, trim); v.box(9, 0, 16, 10, 4, 17, trim); v.box(12, 0, 16, 13, 4, 17, trim);
  return { v, s: 0.3 };
}
function garage(wall) {
  const v = new Vox(13, 10, 15);
  v.walls(0, 0, 0, 13, 8, 15, (x, y, z) => (z === 14 && x >= 2 && x <= 10 && y < 6 ? (y % 2 ? 0xe8e6e0 : 0xd4d2cb) : wall));
  v.box(0, 8, 0, 13, 9, 15, 0x6c727c); v.box(0, 9, 0, 13, 10, 1, 0x6c727c);
  return { v, s: 0.3 };
}
function villa(wall, accent) {
  const v = new Vox(26, 22, 20);
  v.box(0, 0, 0, 26, 1, 20, 0xd9d4c7);
  v.walls(1, 1, 1, 25, 16, 19, (x, y, z) => {
    const wy = (y >= 2 && y <= 5) || (y >= 9 && y <= 12);
    if ((z === 18 || z === 1) && wy && x % 4 !== 0 && x > 2 && x < 23) return y > 8 ? GLASS2 : GLASS;
    if ((x === 1 || x === 24) && wy && z % 4 !== 0 && z > 2 && z < 17) return GLASS;
    if (y === 8) return accent;
    return wall;
  });
  v.box(1, 15, 1, 25, 16, 19, shade(wall, 0.9));
  v.box(0, 16, 0, 26, 17, 20, (x, y, z) => (x === 0 || z === 0 || x === 25 || z === 19 ? WHITE : 0xc9b89a));
  v.box(3, 17, 3, 12, 21, 11, wall); v.box(2, 21, 2, 13, 22, 12, accent);
  v.box(14, 17, 4, 15, 20, 5, WOOD2); v.box(14, 19, 4, 22, 20, 9, (x, y, z) => (x % 3 ? 0xf2546e : WHITE));
  v.box(3, 8, 19, 23, 9, 20, accent);
  for (let x = 3; x < 23; x += 2) v.set(x, 9, 19, WHITE);
  return { v, s: 0.3 };
}
function shop(wall, awn, sign, seed) {
  const v = new Vox(22, 17, 17);
  v.box(0, 0, 0, 22, 14, 16, (x, y, z) => {
    if (x > 0 && x < 21 && z > 0 && z < 15 && y < 13) return -1;
    if (z === 15 && y < 7 && y > 0) return x === 10 || x === 11 ? (y < 6 ? 0x5a3a2a : wall) : x % 7 === 0 ? wall : GLASS;
    if (z === 15 && y >= 9 && y <= 11 && x > 2 && x < 19) return sign;
    if ((z === 15 || z === 0) && y >= 13 && y < 14) return shade(wall, 0.8);
    if (y > 8 && y < 12 && z === 0 && x % 4 === 1) return GLASS2;
    return wall;
  });
  v.box(1, 13, 1, 21, 14, 15, 0x7e848e);
  v.box(0, 14, 0, 22, 15, 16, (x, y, z) => (x === 0 || z === 0 || x === 21 || z === 15 ? shade(wall, 0.8) : undefined));
  v.box(0, 7, 15, 22, 8, 17, (x) => (x % 4 < 2 ? awn : WHITE)); v.box(0, 8, 15, 22, 9, 16, (x) => (x % 4 < 2 ? awn : WHITE));
  v.box(3 + (seed % 10), 14, 4, 6 + (seed % 10), 16, 8, 0xb9bec6);
  for (let x = 4; x < 19; x += 3) v.set(x, 10, 15, (seed + x) % 2 ? WHITE : 0xffe066);
  return { v, s: 0.3 };
}
function apartments(wall, accent) {
  const v = new Vox(24, 40, 20);
  v.box(0, 0, 0, 24, 38, 20, (x, y, z) => {
    if (x > 0 && x < 23 && z > 0 && z < 19) return -1;
    const fl = y % 7, edge = x === 0 || x === 23 || z === 0 || z === 19;
    if (!edge) return wall;
    if (fl === 0) return shade(wall, 0.86);
    const col = x === 0 || x === 23 ? z : x;
    if (fl >= 2 && fl <= 4 && col % 4 !== 0 && col % 4 !== 3) return y < 7 && z === 19 && x > 9 && x < 14 ? 0x5a3a2a : GLASS;
    return wall;
  });
  for (let fy = 7; fy < 36; fy += 7) for (let bx = 2; bx < 22; bx += 8) { v.box(bx, fy, 19, bx + 4, fy + 1, 21 > 20 ? 20 : 21, accent); }
  v.box(0, 38, 0, 24, 39, 20, 0x8a8f98); v.box(3, 39, 3, 8, 40, 7, 0xb9bec6); v.box(15, 39, 10, 19, 40, 16, 0xb9bec6);
  return { v, s: 0.3 };
}
function office(tint, frame) {
  const v = new Vox(20, 66, 20);
  v.box(0, 0, 0, 20, 62, 20, (x, y, z) => {
    if (x > 0 && x < 19 && z > 0 && z < 19) return -1;
    const col = x === 0 || x === 19 ? z : x;
    if (y < 4) return y === 3 ? frame : col % 5 === 0 ? frame : 0x5d8fb0;
    if (col % 5 === 0 || col === 19) return frame;
    if (y % 4 === 0) return shade(frame, 0.92);
    return (y >> 2) % 2 ? tint : shade(tint, 1.1);
  });
  v.box(0, 62, 0, 20, 63, 20, shade(frame, 0.8)); v.box(4, 63, 4, 16, 64, 16, 0x8a8f98); v.box(7, 64, 7, 13, 65, 13, 0xd8d34e); v.box(9, 64, 9, 11, 66, 11, 0xffffff);
  return { v, s: 0.5 };
}
function hotel(wall, accent) {
  const v = new Vox(30, 52, 18);
  v.box(0, 0, 0, 30, 48, 18, (x, y, z) => {
    if (x > 0 && x < 29 && z > 0 && z < 17) return -1;
    const fl = y % 6, col = x === 0 || x === 29 ? z : x;
    if (y < 5) return y === 4 ? accent : col % 6 === 0 ? wall : GLASS2;
    if (fl === 0) return WHITE;
    if (fl >= 2 && fl <= 4 && col % 3 !== 0) return GLASS;
    return wall;
  });
  for (let y = 6; y < 48; y += 6) v.box(0, y, 17, 30, y + 1, 18 + 0, accent);
  v.box(0, 48, 0, 30, 49, 18, accent); v.box(6, 49, 6, 24, 52, 12, (x, y) => (y === 51 ? 0xe8453c : WHITE));
  return { v, s: 0.4 };
}
function waterTower() {
  const v = new Vox(14, 30, 14);
  for (const [x, z] of [[1, 1], [11, 1], [1, 11], [11, 11]]) v.box(x, 0, z, x + 2, 18, z + 2, 0x7d6a5b);
  v.box(2, 8, 2, 12, 9, 3, 0x7d6a5b); v.box(2, 8, 11, 12, 9, 12, 0x7d6a5b);
  v.cyl(7, 7, 6.6, 18, 27, (x, y) => (y === 22 ? 0xffffff : 0x4bb3d8));
  for (let y = 27; y < 30; y++) v.cyl(7, 7, 6 - (y - 27) * 2, y, y + 1, 0x2f86b0);
  return { v, s: 0.3 };
}
function carousel() {
  const v = new Vox(21, 20, 21);
  v.cyl(10.5, 10.5, 10.4, 0, 2, (x, y) => (y ? 0xf4e4c1 : 0xc0484c));
  v.cyl(10.5, 10.5, 1.5, 2, 14, 0xffd23f);
  const HC = [0xffffff, 0xf26b8a, 0x6fd3e8, 0xffd23f, 0xb27ce0, 0x8fdc7a];
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, x = Math.round(10 + Math.cos(a) * 7), z = Math.round(10 + Math.sin(a) * 7); v.box(x, 2, z, x + 1, 13, z + 1, 0xe8c75a); v.box(x - 1, 5, z, x + 2, 7, z + 1, HC[i]); v.set(x + 1, 7, z, HC[i]); }
  for (let y = 13; y < 20; y++) v.cyl(10.5, 10.5, 10.8 - (y - 13) * 1.5, y, y + 1, (x, yy, z) => (Math.floor((Math.atan2(z - 10, x - 10) + 4) * 2.6) % 2 ? 0xe8453c : WHITE));
  return { v, s: 0.25 };
}
function ferris() {
  const v = new Vox(31, 33, 7);
  const cx = 15, cy = 17, R = 13;
  for (let y = 0; y < 33; y++) for (let x = 0; x < 31; x++) {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
    if (Math.abs(d - R) < 0.6) { v.set(x, y, 2, 0xe8453c); v.set(x, y, 4, 0xe8453c); }
    const a = Math.atan2(dy, dx);
    if (d < R && Math.abs(((a * 8) / Math.PI) % 2) < 0.12 * (12 / Math.max(d, 1))) v.set(x, y, 3, 0xf4e4c1);
  }
  v.box(cx - 1, cy - 1, 1, cx + 2, cy + 2, 6, 0xffd23f);
  for (let y = 0; y < cy; y++) { const o = Math.round((cy - y) * 0.45); v.set(cx - o, y, 0, 0xb9bec6); v.set(cx + o, y, 0, 0xb9bec6); v.set(cx - o, y, 6, 0xb9bec6); v.set(cx + o, y, 6, 0xb9bec6); }
  const GC = [0x6fd3e8, 0xffd23f, 0xf26b8a, 0x8fdc7a, 0xb27ce0, 0xff8f3f, 0x6fd3e8, 0xf26b8a];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, x = Math.round(cx + Math.cos(a) * R), y = Math.round(cy + Math.sin(a) * R); v.box(x - 1, y - 3, 1, x + 2, y, 6, GC[i]); }
  return { v, s: 0.4 };
}
function tent(a) {
  const v = new Vox(17, 17, 17);
  for (let y = 0; y < 15; y++) { const r = y < 6 ? 8.2 : 8.2 - (y - 6) * 0.9; v.cyl(8.5, 8.5, Math.max(0.6, r), y, y + 1, (x, yy, z) => { const ang = Math.atan2(z - 8, x - 8); if (yy < 6 && z > 13 && Math.abs(x - 8.5) < 2) return -1; return Math.floor((ang + 4) * 2.2) % 2 ? a : WHITE; }); }
  v.box(8, 15, 8, 9, 17, 9, DARK); v.box(9, 16, 8, 11, 17, 9, 0xffd23f);
  for (let y = 1; y < 6; y++) for (let z = 1; z < 16; z++) for (let x = 1; x < 16; x++) if (Math.hypot(x - 8, z - 8) < 7.2) v.set(x, y, z, -1);
  return { v, s: 0.2 };
}
function pier() {
  const v = new Vox(14, 5, 14);
  for (const x of [1, 12]) for (const z of [1, 12]) v.box(x, 0, z, x + 1, 4, z + 1, WOOD2);
  v.box(0, 3, 0, 14, 4, 14, (x, y, z) => (z % 2 ? WOOD : 0xcf9a63));
  v.box(0, 4, 0, 1, 5, 14, (x, y, z) => (z % 3 === 0 ? WOOD2 : undefined)); v.box(13, 4, 0, 14, 5, 14, (x, y, z) => (z % 3 === 0 ? WOOD2 : undefined));
  return { v, s: 0.3 };
}
function rubble(n, seed) {
  const v = new Vox(n, 4, n);
  const C = [0xd9d0c1, 0xcdc2b0, 0xe8dfcf, 0xc4774f, 0xe2b778, 0xb9c0c8];
  for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
    const d = Math.hypot(x - n / 2 + 0.5, z - n / 2 + 0.5) / (n / 2), k = hash4(x >> 1, z >> 1, seed);
    const hgt = Math.round((1 - d * d) * 3.2 + ((k & 3) - 1.5) * 0.35);
    for (let y = 0; y < Math.min(4, hgt); y++) v.set(x, y, z, y === hgt - 1 ? C[(k >>> 3) % 6] : C[(k >>> 6) % 3]);
  }
  return { v, s: 0.3 };
}
function person(shirt, skin, hair, pants, up) {
  const v = new Vox(5, 11, 3);
  v.box(1, 0, 1, 2, 4, 2, pants); v.box(3, 0, 1, 4, 4, 2, pants);
  v.box(1, 4, 0, 4, 7, 3, shirt); v.box(1, 7, 0, 4, 10, 3, skin); v.box(1, 9, 0, 4, 10, 3, hair); v.box(1, 8, 0, 4, 9, 1, (x) => (x === 2 ? skin : -1));
  v.set(1, 8, 2, hair); v.set(3, 8, 2, hair); v.set(2, 10, 1, hair);
  v.set(1, 8, 0, 0x2a2d35); v.set(3, 8, 0, 0x2a2d35);
  if (up) { v.box(0, 6, 1, 1, 11, 2, skin); v.box(4, 6, 1, 5, 11, 2, skin); v.set(0, 6, 1, shirt); v.set(4, 6, 1, shirt); }
  else { v.box(0, 3, 1, 1, 7, 2, skin); v.box(4, 3, 1, 5, 7, 2, skin); v.set(0, 6, 1, shirt); v.set(4, 6, 1, shirt); }
  return { v, s: 0.1 };
}
function buggy() {
  const Y = 0xffc928, R = 0xe8453c;
  const v = new Vox(11, 10, 16);
  v.box(1, 2, 1, 10, 4, 15, (x, y, z) => (y === 2 ? shade(Y, 0.82) : Y));
  v.box(2, 4, 5, 9, 5, 11, 0x3a3f4b);
  v.box(1, 4, 5, 2, 9, 6, R); v.box(9, 4, 5, 10, 9, 6, R); v.box(1, 8, 5, 10, 9, 11, R); v.box(1, 4, 10, 2, 9, 11, R); v.box(9, 4, 10, 10, 9, 11, R);
  v.box(3, 9, 7, 5, 10, 9, 0xff3b3b); v.box(6, 9, 7, 8, 10, 9, 0xffa23b);
  for (const z of [1, 12]) { v.box(0, 0, z, 2, 3, z + 3, 0x24262c); v.box(9, 0, z, 11, 3, z + 3, 0x24262c); }
  v.box(4, 3, 15, 7, 4, 16, WHITE); v.set(2, 3, 15, 0xfff3b0); v.set(8, 3, 15, 0xfff3b0);
  return { v, s: 0.15 };
}
function heli() {
  const v = new Vox(9, 9, 24);
  v.ellipsoid(4.5, 4.5, 8, 4.4, 3.6, 7, (x, y, z) => (z > 11 && y > 3 ? GLASS : y < 3 ? WHITE : 0xe8453c));
  v.box(4, 4, 14, 5, 6, 23, 0xe8453c); v.box(4, 6, 21, 5, 8, 23, WHITE);
  v.box(1, 0, 3, 2, 1, 14, DARK); v.box(7, 0, 3, 8, 1, 14, DARK); v.box(1, 1, 5, 2, 2, 6, DARK); v.box(7, 1, 5, 8, 2, 6, DARK); v.box(1, 1, 11, 2, 2, 12, DARK); v.box(7, 1, 11, 8, 2, 12, DARK);
  v.box(4, 8, 7, 5, 9, 9, DARK);
  return { v, s: 0.15 };
}
function rotor() {
  const v = new Vox(31, 1, 31);
  for (let i = 0; i < 31; i++) { v.set(i, 0, 15, 0x30343c); v.set(15, 0, i, 0x30343c); }
  return { v, s: 0.15, cy: 0 };
}
function balloon() {
  const v = new Vox(6, 7, 6);
  v.ellipsoid(3, 3, 3, 3, 3.4, 3, (x, y, z) => (x + y < 3 ? 0xbff0ff : 0x4fb8ff)); v.set(3, 6, 3, 0x2e86c8);
  return { v, s: 0.14 };
}
function netModel() {
  const v = new Vox(15, 8, 15);
  v.ellipsoid(7.5, 0, 7.5, 7.5, 8, 7.5, (x, y, z) => ((x + y) % 3 === 0 || (z + y) % 3 === 0 ? 0xf1e7cf : -1));
  for (let y = 0; y < 8; y++) for (let z = 1; z < 14; z++) for (let x = 1; x < 14; x++) { const dx = (x + 0.5 - 7.5) / 6.4, dy = (y + 0.5) / 6.9, dz = (z + 0.5 - 7.5) / 6.4; if (dx * dx + dy * dy + dz * dz < 1) v.set(x, y, z, -1); }
  return { v, s: 0.16 };
}

const W = [0xf3e3c3, 0xbfd9ee, 0xf2b8a0, 0xbfe3c8, 0xf5e19a, 0xe9d4f0];
const RF = [0xd9573b, 0x5f6b7a, 0x8b5a3c, 0x2f8f8a, 0x3b6fb6, 0xc2464f];
const CAR = [0xe8453c, 0x3b7bd9, 0xffc928, 0x55c7a0, 0xf28c38, 0xb27ce0];

// key → definition. tier: crab tier needed (1-6). hp: swipes at equal tier. value: score/growth.
export const DEFS = {};
const def = (key, build, o) => { DEFS[key] = { key, build, tier: 1, hp: 1, value: 3, tag: null, solid: true, ...o }; };
[[0xe8453c, WHITE], [0x2f8fd8, WHITE], [0xffc928, 0x27a9a6]].forEach(([a, b], i) => def('umbrella' + i, () => umbrella(a, b), { tier: 1, value: 4, tag: 'umbrella', solid: false }));
[0x2f8fd8, 0xe8453c, 0x27a9a6].forEach((a, i) => def('chair' + i, () => deckchair(a), { tier: 1, value: 3, tag: 'chair', solid: false }));
def('castle', sandcastle, { tier: 1, value: 4, tag: 'castle', solid: false, dust: 0xe9c97c });
def('cart0', () => iceCart(0xf6a5c0, 0x6fd3c4), { tier: 2, value: 14, tag: 'cart', heal: 18 });
def('cart1', () => iceCart(0x9fe0c4, 0xf26b8a), { tier: 2, value: 14, tag: 'cart', heal: 18 });
[0, 1, 2].forEach((i) => def('palm' + i, () => palm(i + 3), { tier: 2, value: 10, tag: 'tree', fall: true }));
[0x2f8fd8, 0xe8453c].forEach((a, i) => def('boat' + i, () => boat(a), { tier: 2, value: 10, tag: 'boat', solid: false }));
def('lifeguard', lifeguardTower, { tier: 3, hp: 2, value: 34, tag: 'tower' });
[0xe8453c, 0x2f8fd8, 0x27b07a, 0xffb21f].forEach((a, i) => def('hut' + i, () => beachHut(a), { tier: 3, hp: 2, value: 28, tag: 'hut' }));
def('lighthouse', lighthouse, { tier: 6, hp: 3, value: 900, tag: 'landmark' });
[0, 1].forEach((i) => def('rock' + i, () => rock(i + 9), { tier: 4, hp: 2, value: 30, dust: 0x9b9b96 }));
def('bench', bench, { tier: 1, value: 3, tag: 'bench', solid: false });
def('lamp', lamp, { tier: 1, value: 3, tag: 'lamp' });
def('bin0', () => bin(0x3f9a5a), { tier: 1, value: 2, solid: false }); def('bin1', () => bin(0x3b7bd9), { tier: 1, value: 2, solid: false });
def('stall0', () => stall(0xe8453c, 0xf4e4c1), { tier: 3, hp: 2, value: 30, tag: 'stall' });
def('stall1', () => stall(0x27a9a6, 0xffe9b0), { tier: 3, hp: 2, value: 30, tag: 'stall' });
def('fence0', () => fence(WHITE), { tier: 1, value: 2, tag: 'fence' }); def('fence1', () => fence(0xb5824e), { tier: 1, value: 2, tag: 'fence' });
[0, 1].forEach((i) => def('hedge' + i, () => hedge(i + 5), { tier: 1, value: 3, tag: 'hedge', dust: 0x4caf4b }));
[0, 1, 2].forEach((i) => def('bush' + i, () => bush(i), { tier: 1, value: 2, tag: 'hedge', solid: false, dust: 0x4caf4b }));
def('tree0', () => tree('round', 1), { tier: 2, value: 9, tag: 'tree', fall: true });
def('tree1', () => tree('pine', 2), { tier: 2, value: 9, tag: 'tree', fall: true });
def('tree2', () => tree('blossom', 3), { tier: 2, value: 11, tag: 'tree', fall: true });
[0, 1].forEach((i) => def('flowers' + i, () => flowers(i + 1), { tier: 1, value: 2, solid: false, noShadow: true }));
def('mailbox0', () => mailbox(0x3b7bd9), { tier: 1, value: 2, tag: 'mailbox' }); def('mailbox1', () => mailbox(0xe8453c), { tier: 1, value: 2, tag: 'mailbox' });
CAR.forEach((a, i) => def('car' + i, () => car(a), { tier: 2, hp: 2, value: 14, tag: 'car' }));
def('taxi', () => car(0xffc928, 'taxi'), { tier: 2, hp: 2, value: 16, tag: 'car' });
[0xf4f2ee, 0x27a9a6, 0xf28c38].forEach((a, i) => def('van' + i, () => van(a), { tier: 3, hp: 2, value: 26, tag: 'car' }));
[[0xb5824e, 0x2f8f8a], [0xd8cdb8, 0xd9573b], [0x7aa6c2, 0x5f6b7a]].forEach(([a, r], i) => def('shed' + i, () => shed(a, r), { tier: 3, hp: 2, value: 30, tag: 'shed' }));
def('pool', pool, { tier: 3, hp: 1, value: 32, tag: 'pool', solid: false, splash: true, dust: 0x7fd5e6 });
W.forEach((w, i) => def('house' + i, () => house(w, RF[i], i), { tier: 4, hp: 3, value: 110, tag: 'house', rubble: 'rubble1' }));
[0, 1].forEach((i) => def('garage' + i, () => garage(W[i * 2 + 1]), { tier: 4, hp: 2, value: 70, tag: 'house', rubble: 'rubble0' }));
[[0xf6f1e6, 0x2f8fd8], [0xf2d1b3, 0x27a9a6], [0xe4ecf2, 0xe8453c]].forEach(([w, a], i) => def('villa' + i, () => villa(w, a), { tier: 5, hp: 3, value: 260, tag: 'house', rubble: 'rubble2' }));
[[0xf3e3c3, 0xe8453c, 0x2f8fd8], [0xbfe3c8, 0x27a9a6, 0xe8453c], [0xf2b8a0, 0x3b6fb6, 0xffc928], [0xe6e0f2, 0xf28c38, 0x27a9a6]].forEach(([w, a, s], i) => def('shop' + i, () => shop(w, a, s, i * 3), { tier: 4, hp: 3, value: 120, tag: 'shop', rubble: 'rubble1' }));
[[0xe9c9a8, 0x2f8f8a], [0xd7dde6, 0xe8453c], [0xf3dca0, 0x3b6fb6]].forEach(([w, a], i) => def('apart' + i, () => apartments(w, a), { tier: 5, hp: 3, value: 320, tag: 'block', rubble: 'rubble2' }));
[[0x5fa8d3, 0xe9edf2], [0x6fc2c0, 0xf4efe4], [0x7f95c9, 0xdfe5ee]].forEach(([t, f], i) => def('office' + i, () => office(t, f), { tier: 6, hp: 3, value: 700, tag: 'tower', rubble: 'rubble3' }));
def('hotel0', () => hotel(0xf6d4c4, 0x27a9a6), { tier: 6, hp: 3, value: 650, tag: 'tower', rubble: 'rubble3' });
def('hotel1', () => hotel(0xf9eecf, 0xe8453c), { tier: 6, hp: 3, value: 650, tag: 'tower', rubble: 'rubble3' });
def('watertower', waterTower, { tier: 5, hp: 2, value: 200, tag: 'landmark', splash: true });
def('carousel', carousel, { tier: 4, hp: 2, value: 150, tag: 'ride' });
def('ferris', ferris, { tier: 6, hp: 3, value: 600, tag: 'ride' });
[0xe8453c, 0x2f8fd8, 0xb27ce0].forEach((a, i) => def('tent' + i, () => tent(a), { tier: 3, hp: 2, value: 36, tag: 'ride' }));
def('pier', pier, { tier: 4, hp: 1, value: 40, tag: 'pier', solid: false });
def('rubble0', () => rubble(10, 1), { tier: 99, solid: false, deco: true });
def('rubble1', () => rubble(16, 2), { tier: 99, solid: false, deco: true });
def('rubble2', () => rubble(22, 3), { tier: 99, solid: false, deco: true });
def('rubble3', () => rubble(30, 4), { tier: 99, solid: false, deco: true });
// actors (not placed by the world generator)
const SHIRTS = [0xe8453c, 0x2f8fd8, 0xffc928, 0x27b07a, 0xf26b8a, 0xffffff], SKINS = [0xf2c9a0, 0xc68d5e, 0x8d5a3b, 0xf5d7b8], HAIR = [0x3a2a20, 0xe0b04a, 0x1f1a17, 0xa0522d], PANTS = [0x2f4f7f, 0xe9d8b0, 0x3a3f4b, 0x27a9a6];
export const PEOPLE = 6;
for (let i = 0; i < PEOPLE; i++) for (const up of [0, 1]) def(`person${i}_${up}`, () => person(SHIRTS[i], SKINS[i % 4], HAIR[(i * 3) % 4], PANTS[(i + 1) % 4], up), { actor: true });
def('buggy', buggy, { actor: true, tier: 3, value: 40, dust: 0xffc928 });
def('police', () => car(0x2f5fc4, 'police'), { actor: true, tier: 3, value: 50 });
def('heli', heli, { actor: true, tier: 5, value: 120 });
def('rotor', rotor, { actor: true });
def('balloon', balloon, { actor: true });
def('net', netModel, { actor: true });

const geoCache = new Map();
/** Geometry and derived metrics for a model, built the first time it is asked for. */
export function model(key) {
  let m = geoCache.get(key);
  if (m) return m;
  const d = DEFS[key];
  const b = d.build();
  const g = meshVox(b.v, b.s, { cy: b.cy ?? 0, ground: !d.actor && !d.deco });
  const u = g.userData;
  m = { ...d, geo: g, s: b.s, hx: u.w / 2, hz: u.d / 2, h: u.h, palette: u.palette, voxels: u.voxels };
  geoCache.set(key, m);
  return m;
}
export const TIER_KEYS = Object.keys(DEFS).filter((k) => !DEFS[k].actor);
export { mix };
