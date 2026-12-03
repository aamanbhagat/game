/**
 * Cover art for the portal's posters and share image.
 *
 * A game with assets-src/covers/<slug>.jpg (or .png/.webp) gets its poster.avif,
 * poster-400.avif and og.jpg made from that picture instead of a screenshot.
 * Screenshots (shot-1, shot-2) still come from the game itself.
 *
 * The posters are 16:10 and most cover art is 16:9, so the whole picture is kept
 * (no titles cut off at the sides) and the thin bands above and below are filled
 * with a blurred copy of it.
 *
 *   node tools/lib/cover.mjs [slug…]     rewrite those games' posters now (no slug: all covers)
 */
import { existsSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const COVERS = join(ROOT, 'assets-src/covers');

export function coverPath(slug) {
  for (const ext of ['.jpg', '.png', '.webp']) {
    const p = join(COVERS, slug + ext);
    if (existsSync(p)) return p;
  }
  return null;
}

/** The cover at exactly width×height, whole picture visible, blurred fill around it. */
export async function coverAt(file, width, height) {
  const bg = await sharp(file).resize(width, height, { fit: 'cover' }).blur(Math.max(4, width / 40)).modulate({ brightness: 0.8 }).toBuffer();
  const fg = await sharp(file).resize(width, height, { fit: 'inside' }).toBuffer();
  const m = await sharp(fg).metadata();
  return sharp(bg)
    .composite([{ input: fg, left: Math.round((width - m.width) / 2), top: Math.round((height - m.height) / 2) }])
    .png()
    .toBuffer();
}

async function avifUnder(input, maxBytes) {
  let lo = 20, hi = 75, best = null;
  while (lo <= hi) {
    const q = Math.round((lo + hi) / 2);
    const buf = await sharp(input).avif({ quality: q, effort: 4 }).toBuffer();
    if (buf.length <= maxBytes) { best = { buf, q }; lo = q + 1; } else hi = q - 1;
  }
  return best || { buf: await sharp(input).avif({ quality: 10, effort: 9 }).toBuffer(), q: 10 };
}

/** Writes poster.avif, poster-400.avif and og.jpg from the cover. Returns {name: {bytes, quality}}. */
export async function writeCoverMedia(file, mediaDir) {
  mkdirSync(mediaDir, { recursive: true });
  const files = {
    'poster.avif': await avifUnder(await coverAt(file, 800, 500), 38 * 1024),
    'poster-400.avif': await avifUnder(await coverAt(file, 400, 250), 20 * 1024),
    'og.jpg': { buf: await sharp(await coverAt(file, 1200, 750)).jpeg({ quality: 80, mozjpeg: true }).toBuffer(), q: 80 },
  };
  const out = {};
  for (const [name, f] of Object.entries(files)) {
    writeFileSync(join(mediaDir, name), f.buf);
    out[name] = { bytes: f.buf.length, quality: f.q };
  }
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let slugs = process.argv.slice(2);
  if (!slugs.length) slugs = existsSync(COVERS) ? readdirSync(COVERS).map((f) => basename(f, extname(f))) : [];
  for (const slug of slugs) {
    const file = coverPath(slug);
    if (!file) { console.error(`cover: no assets-src/covers/${slug}.jpg`); process.exitCode = 1; continue; }
    const m = await writeCoverMedia(file, join(ROOT, 'public/media', slug));
    console.log(`${slug.padEnd(20)} ${Object.entries(m).map(([n, v]) => `${n} ${(v.bytes / 1024).toFixed(0)} KB`).join('  ')}`);
  }
}
