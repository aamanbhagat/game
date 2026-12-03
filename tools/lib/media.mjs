/**
 * Loads a game through the dev game host inside the harness frame, measures
 * time to `ready` and the bytes needed before it, and writes the portal's
 * media files: poster.avif (800×500), poster-400.avif (400×250), og.jpg
 * (1200×750), shot-1.avif and shot-2.avif (1280×800).
 */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { ensureDevHost } from '../dev-game-host.mjs';
import { startHarness, waitForMessage } from './harness.mjs';
import { coverPath, writeCoverMedia } from './cover.mjs';

const require = createRequire(import.meta.url);

export function loadPlaywright() {
  try {
    return require('playwright');
  } catch {
    // Installed globally: resolve from the global node_modules.
    const { execSync } = require('node:child_process');
    const root = execSync('npm root -g', { encoding: 'utf8' }).trim();
    return require(join(root, 'playwright'));
  }
}

/** Encodes AVIF at the highest quality that fits `maxBytes`. */
async function avifUnder(input, width, height, maxBytes) {
  let lo = 20;
  let hi = 75;
  let best = null;
  while (lo <= hi) {
    const q = Math.round((lo + hi) / 2);
    const buf = await sharp(input).resize(width, height, { fit: 'cover' }).avif({ quality: q, effort: 4 }).toBuffer();
    if (buf.length <= maxBytes) {
      best = { buf, q };
      lo = q + 1;
    } else hi = q - 1;
  }
  if (!best) {
    const buf = await sharp(input).resize(width, height, { fit: 'cover' }).avif({ quality: 10, effort: 9 }).toBuffer();
    best = { buf, q: 10 };
  }
  return best;
}

/**
 * @param {{slug: string, root: string, mediaDir: string, sizeOf: (path: string) => number|null, readyTimeout?: number, writeMedia?: boolean}} o
 */
export async function captureGame(o) {
  const host = await ensureDevHost({ root: o.root });
  const harness = await startHarness();
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const result = { readyMs: null, wallMs: null, downloadKB: null, transferKB: null, requested: [], consoleErrors: [], media: {} };
  try {
    const context = await browser.newContext({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    const gameUrl = host.url(o.slug);
    const gameOrigin = new URL(gameUrl).origin;
    const requested = new Map();
    let ready = false;
    page.on('requestfinished', async (req) => {
      const u = new URL(req.url());
      if (u.origin !== gameOrigin) return;
      let bytes = 0;
      try {
        bytes = (await req.sizes()).responseBodySize;
      } catch {}
      if (!requested.has(u.pathname)) requested.set(u.pathname, { bytes, beforeReady: !ready });
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') result.consoleErrors.push(msg.text().slice(0, 300));
    });
    const t0 = Date.now();
    await page.goto(harness.url(gameUrl));
    const msg = await waitForMessage(page, 'ready', o.readyTimeout ?? 15000);
    ready = true;
    result.wallMs = Date.now() - t0;
    if (msg) result.readyMs = msg.ms;
    // Let in-flight responses settle so their sizes are recorded.
    await page.waitForTimeout(300);

    // downloadKB: compressed bytes the player needs before the first frame,
    // from the manifest's served sizes (br where we have it), so it does not
    // depend on whether the local browser negotiated br over plain HTTP.
    let fromManifest = 0;
    let transferred = 0;
    for (const [path, r] of requested) {
      if (!r.beforeReady) continue;
      transferred += r.bytes;
      const s = o.sizeOf(path);
      fromManifest += s ?? r.bytes;
      result.requested.push(path);
    }
    result.downloadKB = Math.max(1, Math.round(fromManifest / 1024));
    result.transferKB = Math.round(transferred / 1024);

    if (o.writeMedia !== false) {
      mkdirSync(o.mediaDir, { recursive: true });
      await page.waitForTimeout(1000);
      const shot1 = await page.screenshot({ type: 'png' });
      // Just off dead centre: grids often have a gap exactly in the middle.
      await page.mouse.click(323, 203);
      await page.keyboard.press('Space');
      await page.waitForTimeout(3000);
      const shot2 = await page.screenshot({ type: 'png' });

      const poster = await avifUnder(shot1, 800, 500, 50 * 1024);
      const small = await avifUnder(shot1, 400, 250, 20 * 1024);
      const s1 = await avifUnder(shot1, 1280, 800, 150 * 1024);
      const s2 = await avifUnder(shot2, 1280, 800, 150 * 1024);
      const og = await sharp(shot1).resize(1200, 750).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
      const files = {
        'poster.avif': poster,
        'poster-400.avif': small,
        'shot-1.avif': s1,
        'shot-2.avif': s2,
        'og.jpg': { buf: og, q: 80 },
      };
      // Cover art (assets-src/covers/<slug>.jpg), when there is one, replaces the posters and og image.
      const cover = coverPath(o.slug);
      if (cover) for (const n of ['poster.avif', 'poster-400.avif', 'og.jpg']) delete files[n];
      for (const [name, f] of Object.entries(files)) {
        writeFileSync(join(o.mediaDir, name), f.buf);
        result.media[name] = { bytes: f.buf.length, quality: f.q };
      }
      if (cover) Object.assign(result.media, await writeCoverMedia(cover, o.mediaDir));
    }
    await context.close();
  } finally {
    await browser.close();
    await harness.close();
    await host.close();
  }
  return result;
}
