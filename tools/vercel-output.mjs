#!/usr/bin/env node
/**
 * Vercel demo build (not production; see docs/vercel-demo.md).
 *
 * Packs dist/ (built with SL_TARGET=vercel) and the ingested games in
 * .games-out/ into .vercel/output/, using Vercel's Build Output API v3, so the
 * headers that dist/_headers gives Cloudflare apply on Vercel too:
 *
 *   /                      portal pages, portal CSP (frame-src 'self')
 *   /play/__sl/shim.js     the shim, allowing this deployment's own origin
 *   /play/{slug}/          a game's entry page (no-cache), game CSP
 *   /play/{slug}/v{n}/...  its versioned files (immutable)
 *
 *   node tools/vercel-output.mjs
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const GAMES = join(ROOT, '.games-out');
const OUT = join(ROOT, '.vercel/output');
const STATIC = join(OUT, 'static');
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const fail = (msg) => { console.error(`vercel-output: ${msg}`); process.exit(1); };
if (!existsSync(join(DIST, '_headers'))) fail('dist/_headers is missing; run `SL_TARGET=vercel npm run build` first.');
const shimPath = join(ROOT, 'shim/dist/shim.js');
if (!existsSync(shimPath)) fail('shim/dist/shim.js is missing; run `npm run shim:build` first.');

// Parse dist/_headers (Cloudflare format) into [{ path, headers }].
const blocks = [];
for (const line of readFileSync(join(DIST, '_headers'), 'utf8').split('\n')) {
  if (!line.trim()) continue;
  if (!/^\s/.test(line)) { blocks.push({ path: line.trim(), headers: {} }); continue; }
  const i = line.indexOf(':');
  blocks.at(-1).headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
}
const all = blocks.find((b) => b.path === '/*');
if (!all || !/frame-src 'self'/.test(all.headers['Content-Security-Policy'] || '')) {
  fail("dist was not built for Vercel (portal CSP lacks frame-src 'self'); run `SL_TARGET=vercel npm run build`.");
}

// Same CSP the game host Worker sends (workers/game-host/src/handler.ts, gameCsp).
const gameCsp = [
  "default-src 'none'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob:",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob:",
  "frame-src 'none'",
  "form-action 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join('; ');
const gameBase = {
  'Content-Security-Policy': gameCsp,
  'X-Robots-Tag': 'noindex',
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(STATIC, { recursive: true });
cpSync(DIST, STATIC, { recursive: true, filter: (src) => !src.endsWith('/_headers') });

// Games: entry page rewritten to live under /play/{slug}/; no .br siblings (Vercel compresses).
const games = [];
for (const slug of existsSync(GAMES) ? readdirSync(GAMES) : []) {
  const dir = join(GAMES, slug);
  if (!SLUG_RE.test(slug) || !existsSync(join(dir, 'index.html')) || !existsSync(join(dir, 'manifest.json'))) continue;
  const dest = join(STATIC, 'play', slug);
  mkdirSync(dest, { recursive: true });
  let html = readFileSync(join(dir, 'index.html'), 'utf8');
  const base = /<base href="\/(v[1-9][0-9]*)\/">/.exec(html);
  if (!base || !html.includes('<script src="/__sl/shim.js"></script>')) fail(`${slug}: entry page has no intake <base>/shim tag`);
  html = html.replace(base[0], `<base href="/play/${slug}/${base[1]}/">`).replace('<script src="/__sl/shim.js"></script>', '<script src="/play/__sl/shim.js"></script>');
  writeFileSync(join(dest, 'index.html'), html);
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && /^v[1-9][0-9]*$/.test(e.name)) {
      cpSync(join(dir, e.name), join(dest, e.name), { recursive: true, filter: (src) => !src.endsWith('.br') });
    }
  }
  games.push(slug);
}
if (!games.length) fail('no games in .games-out/; run `node tools/ingest-all.mjs --no-media` first.');

// The shim only talks to allowed portal origins; here that is the page's own origin.
mkdirSync(join(STATIC, 'play/__sl'), { recursive: true });
writeFileSync(join(STATIC, 'play/__sl/shim.js'), readFileSync(shimPath, 'utf8').split('__SL_PORTAL_ORIGINS__').join('[location.origin]'));

const portalHeaders = { ...all.headers };
const route = (src, headers) => ({ src, headers, continue: true });
const routes = [
  // Portal pages: everything outside /play/ (a game document must not get the portal CSP too).
  route('^/(?!play/).*$', portalHeaders),
  ...blocks
    .filter((b) => b.path !== '/*' && b.path.endsWith('/*'))
    .map((b) => route(`^${b.path.slice(0, -1).replace(/[.]/g, '\\.')}.*$`, b.headers)),
  route('^/play/.*$', gameBase),
  route('^/play/__sl/shim\\.js$', { 'Cache-Control': 'public, max-age=300' }),
  route('^/play/[^/]+/(?:index\\.html)?$', { 'Cache-Control': 'no-cache' }),
  route('^/play/[^/]+/v[1-9][0-9]*/.*$', { 'Cache-Control': 'public, max-age=31536000, immutable' }),
  // trailingSlash: 'always' — /games/chess redirects to /games/chess/.
  { src: '^/((?:[^/]+/)*[^/.]+)$', headers: { Location: '/$1/' }, status: 308 },
  { handle: 'filesystem' },
  { src: '^/.*$', dest: '/404.html', status: 404 },
];
writeFileSync(join(OUT, 'config.json'), JSON.stringify({ version: 3, routes }, null, 2) + '\n');
console.log(`vercel-output: .vercel/output ready with ${games.length} games (${games.join(', ')}).`);
