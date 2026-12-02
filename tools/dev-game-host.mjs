#!/usr/bin/env node
/**
 * Local game host: http://{slug}-play.localhost:8787/
 *
 * Runs the SAME handler as the production Worker (workers/game-host/src/handler.ts,
 * bundled with esbuild at startup) over a folder that mirrors the R2 keys
 * (.games-out/ by default). Top-level visits redirect to the portal like
 * production; add ?direct=1 to view a game on its own (dev only).
 *
 *   node tools/dev-game-host.mjs [--port 8787] [--root .games-out]
 *
 * Env: SL_PORTAL_ORIGINS (comma list), SL_PORTAL_URL.
 */
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, openSync, readSync, closeSync, statSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const DEV_PORT = 8787;
export const DEV_PORTAL_ORIGINS = ['http://localhost:4321', 'http://127.0.0.1:4321', 'http://localhost:4399'];
export const DEV_PORTAL_URL = 'http://localhost:4321';
export const DEFAULT_GAMES_DIR = join(ROOT, '.games-out');

let handlerModule = null;
/** Bundles handler.ts once per process and imports it. */
export async function loadHandler() {
  if (handlerModule) return handlerModule;
  const outDir = join(ROOT, 'node_modules/.cache/shortlist');
  mkdirSync(outDir, { recursive: true });
  const res = await build({
    entryPoints: [join(ROOT, 'workers/game-host/src/handler.ts')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: 'node22',
    write: false,
    logLevel: 'warning',
  });
  const code = res.outputFiles[0].text;
  // Content-addressed, written atomically: safe with several tools running at once.
  const outfile = join(outDir, `game-host-handler-${createHash('sha1').update(code).digest('hex').slice(0, 12)}.mjs`);
  if (!existsSync(outfile)) {
    const tmp = `${outfile}.${process.pid}.tmp`;
    writeFileSync(tmp, code);
    renameSync(tmp, outfile);
  }
  handlerModule = await import(pathToFileURL(outfile).href);
  return handlerModule;
}

async function shimSource() {
  const p = join(ROOT, 'shim/dist/shim.js');
  if (!existsSync(p)) {
    const { buildShim } = await import('./build-shim.mjs');
    await buildShim({ quiet: true });
  }
  return readFileSync(p, 'utf8');
}

/** Folder-backed storage with the same interface as the R2 adapter. */
export function folderStorage(root) {
  const base = resolve(root);
  return {
    async get(key, options) {
      const file = resolve(base, key);
      if (!file.startsWith(base + sep)) return null;
      let st;
      try {
        st = statSync(file);
      } catch {
        return null;
      }
      if (!st.isFile()) return null;
      const size = st.size;
      const etag = `"${createHash('sha1').update(`${key}:${size}:${st.mtimeMs}`).digest('hex').slice(0, 16)}"`;
      let offset = 0;
      let length = size;
      let range;
      const r = options?.range;
      if (r) {
        if (r.suffix !== undefined) {
          length = Math.min(r.suffix, size);
          offset = size - length;
        } else {
          offset = Math.min(r.offset ?? 0, size);
          length = Math.max(0, Math.min(r.length ?? size - offset, size - offset));
        }
        range = { offset, length };
      }
      const buf = Buffer.alloc(length);
      const fd = openSync(file, 'r');
      try {
        if (length) readSync(fd, buf, 0, length, offset);
      } finally {
        closeSync(fd);
      }
      return { body: new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength), size, etag, range };
    },
  };
}

/**
 * Starts a dev game host. Returns { port, close(), url(slug) }.
 * @param {{port?: number, root?: string, portalOrigins?: string[], portalUrl?: string, quiet?: boolean}} [o]
 */
export async function startDevHost(o = {}) {
  const { handle } = await loadHandler();
  const root = resolve(o.root || DEFAULT_GAMES_DIR);
  const envOrigins = process.env.SL_PORTAL_ORIGINS?.split(',').map((s) => s.trim()).filter(Boolean);
  const portalOrigins = o.portalOrigins || envOrigins || DEV_PORTAL_ORIGINS;
  const portalUrl = o.portalUrl || process.env.SL_PORTAL_URL || DEV_PORTAL_URL;
  const storage = folderStorage(root);
  let shim = await shimSource();
  let shimMtime = 0;

  const server = createServer(async (req, res) => {
    try {
      if (req.url === '/__sl/dev-health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ shortlistDevHost: 1, root }));
        return;
      }
      // Pick up shim rebuilds without restarting.
      try {
        const m = statSync(join(ROOT, 'shim/dist/shim.js')).mtimeMs;
        if (m !== shimMtime) {
          shimMtime = m;
          shim = readFileSync(join(ROOT, 'shim/dist/shim.js'), 'utf8');
        }
      } catch {}
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
      }
      const request = new Request(`http://${req.headers.host || 'localhost'}${req.url}`, {
        method: req.method,
        headers,
      });
      const response = await handle(request, {
        storage,
        config: { portalOrigins, portalUrl, gameDomain: 'localhost', shimSource: shim, allowDirect: true },
      });
      const out = {};
      response.headers.forEach((v, k) => (out[k] = v));
      const body = response.body ? Buffer.from(await response.arrayBuffer()) : null;
      res.writeHead(response.status, out);
      res.end(req.method === 'HEAD' ? undefined : body);
      if (!o.quiet) console.log(`${response.status} ${req.headers.host}${req.url}`);
    } catch (e) {
      console.error(e);
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Internal error');
    }
  });

  await new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(o.port ?? DEV_PORT, ok);
  });
  const port = server.address().port;
  return {
    port,
    root,
    url: (slug) => `http://${slug}-play.localhost:${port}/`,
    close: () => new Promise((ok) => server.close(() => ok())),
  };
}

/** Is a dev host already answering on this port? Returns its root folder or null. */
export async function probeDevHost(port = DEV_PORT) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/__sl/dev-health`, { signal: AbortSignal.timeout(1000) });
    const j = await r.json();
    return j.shortlistDevHost ? j.root : null;
  } catch {
    return null;
  }
}

/**
 * Reuses a running dev host serving `root` on the default port, else starts
 * one in-process (on the default port if free, otherwise a random port).
 */
export async function ensureDevHost({ root = DEFAULT_GAMES_DIR, quiet = true } = {}) {
  const want = resolve(root);
  const running = await probeDevHost(DEV_PORT);
  if (running === want) {
    return { port: DEV_PORT, root: want, url: (s) => `http://${s}-play.localhost:${DEV_PORT}/`, close: async () => {}, reused: true };
  }
  try {
    return await startDevHost({ root: want, port: running ? 0 : DEV_PORT, quiet });
  } catch (e) {
    if (e.code !== 'EADDRINUSE') throw e;
    return startDevHost({ root: want, port: 0, quiet });
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const opt = (name, def) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : def;
  };
  const host = await startDevHost({ port: Number(opt('--port', DEV_PORT)), root: opt('--root', DEFAULT_GAMES_DIR) });
  console.log(`Game host on http://{slug}-play.localhost:${host.port}/ serving ${host.root}`);
  console.log(`Top-level visits redirect to the portal; add ?direct=1 to open a game directly.`);
}
