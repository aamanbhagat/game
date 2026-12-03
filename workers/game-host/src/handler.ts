/**
 * Game host request handler (plan §5.1). Runtime-agnostic: the Cloudflare
 * Worker (index.ts) passes an R2-backed storage and the Cache API; the local
 * dev server (tools/dev-game-host.mjs) bundles this same file and passes a
 * folder-backed storage. Keep it free of Worker-only and Node-only APIs.
 *
 * Storage key layout (mirrors the URL space of one game host):
 *   {slug}/index.html           entry page, served at / with Cache-Control: no-cache
 *   {slug}/v{n}/{path}          versioned assets, immutable for a year
 *   {slug}/v{n}/{path}.br       precompressed sibling, sent with Content-Encoding: br
 *   {slug}/manifest.json        intake manifest (not served)
 */

export interface StoredObject {
  body: ReadableStream | ArrayBuffer | Uint8Array;
  /** Total size of the object in bytes (not of the range). */
  size?: number;
  /** Strong ETag including quotes, if the storage knows one. */
  etag?: string;
  /** Set when a range was requested and honoured. */
  range?: { offset: number; length: number };
}

export interface ByteRange {
  offset?: number;
  length?: number;
  suffix?: number;
}

export interface GameStorage {
  get(key: string, options?: { range?: ByteRange }): Promise<StoredObject | null>;
}

/** The subset of the Cache API the handler uses (caches.default in a Worker). */
export interface EdgeCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

export interface HostConfig {
  /** Portal origins allowed to frame games and talk to the shim. */
  portalOrigins: string[];
  /** Portal base URL for redirecting top-level visits, no trailing slash. */
  portalUrl: string;
  /** Registrable domain game hosts live under: {slug}-play.{gameDomain} */
  gameDomain: string;
  /** Bundled shim source containing the __SL_PORTAL_ORIGINS__ token. */
  shimSource: string;
  /** Dev only: ?direct=1 serves a top-level visit instead of redirecting. */
  allowDirect?: boolean;
}

export interface HandleOptions {
  storage: GameStorage;
  cache?: EdgeCache;
  config: HostConfig;
  /** ctx.waitUntil in a Worker; cache writes run through it when present. */
  waitUntil?: (p: Promise<unknown>) => void;
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSIONED_RE = /^\/v([1-9][0-9]{0,5})\/(.+)$/;
const YEAR = 31536000;

const TYPES: Record<string, string> = {
  html: 'text/html; charset=utf-8',
  htm: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8',
  map: 'application/json; charset=utf-8',
  webmanifest: 'application/manifest+json; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  csv: 'text/csv; charset=utf-8',
  xml: 'application/xml; charset=utf-8',
  svg: 'image/svg+xml',
  wasm: 'application/wasm',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  avif: 'image/avif',
  ico: 'image/x-icon',
  cur: 'image/x-icon',
  mp3: 'audio/mpeg',
  ogg: 'audio/ogg',
  oga: 'audio/ogg',
  opus: 'audio/ogg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  flac: 'audio/flac',
  mid: 'audio/midi',
  midi: 'audio/midi',
  webm: 'video/webm',
  mp4: 'video/mp4',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
  glb: 'model/gltf-binary',
  gltf: 'model/gltf+json',
  ktx2: 'image/ktx2',
};
const OCTET = 'application/octet-stream';

/** Extensions that intake precompresses (and that may have a .br sibling). */
const COMPRESSIBLE = new Set([
  'html', 'htm', 'js', 'mjs', 'css', 'json', 'map', 'webmanifest', 'txt', 'csv', 'xml', 'svg',
  'wasm', 'data', 'pck', 'unityweb', 'mem', 'bin', 'gltf', 'glb', 'atlas', 'fnt', 'tsv', 'ttf', 'otf',
]);

export function extOf(path: string): string {
  const name = path.slice(path.lastIndexOf('/') + 1);
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

export function contentTypeFor(path: string): string {
  return TYPES[extOf(path)] || OCTET;
}

export function isCompressible(path: string): boolean {
  return COMPRESSIBLE.has(extOf(path));
}

/** CSP sent with every game document (plan §5.1). */
export function gameCsp(portalOrigins: string[]): string {
  const ancestors = portalOrigins.length ? portalOrigins.join(' ') : "'none'";
  return [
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
    `frame-ancestors ${ancestors}`,
  ].join('; ');
}

/** `{slug}-play.{gameDomain}[:port]` → slug, or null. */
export function slugFromHost(host: string | null, gameDomain: string): string | null {
  if (!host) return null;
  const name = host.toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '');
  const suffix = '-play.' + gameDomain.toLowerCase();
  if (!name.endsWith(suffix)) return null;
  const slug = name.slice(0, -suffix.length);
  return slug.length <= 63 && SLUG_RE.test(slug) ? slug : null;
}

/** Rejects anything that could escape the game's folder or confuse a store. */
function safePath(pathname: string): string | null {
  let p: string;
  try {
    p = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (!p.startsWith('/') || p.includes('\\') || p.includes('\0') || p.includes('//')) return null;
  for (const seg of p.split('/').slice(1)) {
    if (seg === '.' || seg === '..') return null;
    if (seg.startsWith('.') && seg !== '') return null; // no dotfiles
  }
  return p;
}

function baseHeaders(h: Headers): Headers {
  h.set('X-Robots-Tag', 'noindex');
  h.set('Permissions-Policy', 'unload=()');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Cross-Origin-Resource-Policy', 'same-origin');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.delete('Set-Cookie');
  return h;
}

function plain(status: number, text: string, extra?: Record<string, string>): Response {
  const h = baseHeaders(new Headers({ 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...extra }));
  return new Response(status === 304 || status === 204 ? null : text, { status, headers: h });
}

function acceptsBr(request: Request): boolean {
  const ae = request.headers.get('Accept-Encoding') || '';
  return /(^|[\s,])br(\s*;\s*q=(?!0(\.0*)?\s*($|,))[0-9.]+)?\s*($|,)/i.test(ae);
}

function parseRange(header: string | null): ByteRange | 'invalid' | null {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === '' && m[2] === '')) return 'invalid';
  if (m[1] === '') return { suffix: Number(m[2]) };
  const offset = Number(m[1]);
  if (m[2] === '') return { offset };
  const end = Number(m[2]);
  if (end < offset) return 'invalid';
  return { offset, length: end - offset + 1 };
}

function cancelBody(obj: StoredObject): void {
  const b = obj.body as ReadableStream;
  if (b && typeof b.cancel === 'function') b.cancel().catch(() => {});
}

/** Response with precompressed bytes passed through untouched (Workers: encodeBody 'manual'). */
function makeResponse(body: BodyInit | null, status: number, headers: Headers, encoded: boolean): Response {
  const init: ResponseInit & { encodeBody?: 'manual' | 'automatic' } = { status, headers };
  if (encoded) init.encodeBody = 'manual';
  return new Response(body, init);
}

function redirectToPortal(slug: string, config: HostConfig): Response {
  return plain(302, 'This game is played on the portal.', {
    Location: `${config.portalUrl.replace(/\/+$/, '')}/games/${slug}/`,
  });
}

export async function handle(request: Request, opts: HandleOptions): Promise<Response> {
  const { config } = opts;
  const url = new URL(request.url);
  const slug = slugFromHost(request.headers.get('Host') || url.host, config.gameDomain);
  if (!slug) return plain(404, 'Not found');
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return plain(405, 'Method not allowed', { Allow: 'GET, HEAD' });
  }

  const path = safePath(url.pathname);
  if (!path) return plain(404, 'Not found');

  // Top-level visits go to the game's page on the portal (plan §5.1).
  const dest = request.headers.get('Sec-Fetch-Dest');
  if (dest === 'document' && !(config.allowDirect && url.searchParams.get('direct') === '1')) {
    return redirectToPortal(slug, config);
  }

  if (path === '/__sl/shim.js') return shimResponse(request, config);

  let key: string;
  let kind: 'entry' | 'asset';
  if (path === '/' || path === '/index.html') {
    key = `${slug}/index.html`;
    kind = 'entry';
  } else if (VERSIONED_RE.test(path)) {
    key = slug + path;
    kind = 'asset';
  } else {
    return plain(404, 'Not found');
  }
  if (key.endsWith('/')) key += 'index.html';

  return serveObject(request, opts, key, kind, slug);
}

function shimResponse(request: Request, config: HostConfig): Response {
  const src = config.shimSource.split('__SL_PORTAL_ORIGINS__').join(JSON.stringify(config.portalOrigins));
  const h = baseHeaders(new Headers({
    'Content-Type': 'text/javascript; charset=utf-8',
    'Cache-Control': 'public, max-age=300',
  }));
  return new Response(request.method === 'HEAD' ? null : src, { status: 200, headers: h });
}

async function serveObject(
  request: Request,
  opts: HandleOptions,
  key: string,
  kind: 'entry' | 'asset',
  slug: string,
): Promise<Response> {
  const { storage, cache, config } = opts;
  const head = request.method === 'HEAD';
  const ext = extOf(key);
  const isDoc = ext === 'html' || ext === 'htm';
  const rangeReq = kind === 'asset' ? parseRange(request.headers.get('Range')) : null;

  // A file stored precompressed by the build itself (Unity's *.br / *.gz):
  // served as-is with the matching Content-Encoding and the inner type.
  let builtEncoding: 'br' | 'gzip' | null = null;
  let typeKey = key;
  if (ext === 'br' || ext === 'gz') {
    builtEncoding = ext === 'br' ? 'br' : 'gzip';
    typeKey = key.slice(0, -ext.length - 1);
  }
  // Our own precompressed sibling.
  // Only versioned assets have .br siblings; the entry page is compressed by the CDN.
  const tryBr = kind === 'asset' && !builtEncoding && isCompressible(key) && acceptsBr(request) && !rangeReq;
  const varies = kind === 'asset' && !builtEncoding && isCompressible(key);

  const cacheable = kind === 'asset' && !!cache && !rangeReq;
  const cacheKey = cacheable
    ? new Request(`https://${slug}.cache.invalid/${key}?enc=${tryBr ? 'br' : 'id'}`, { method: 'GET' })
    : null;

  if (cacheKey && cache) {
    const hit = await cache.match(cacheKey);
    if (hit) {
      const h = new Headers(hit.headers);
      if (varies) h.set('Vary', 'Accept-Encoding');
      baseHeaders(h);
      const enc = h.get('Content-Encoding');
      if (notModified(request, h.get('ETag'))) {
        hit.body?.cancel().catch(() => {});
        return makeResponse(null, 304, h, false);
      }
      // The Cache API hands back the body decoded; with the Content-Encoding
      // header still set, the runtime encodes it again on the way out
      // (encodeBody 'automatic'), so the length is no longer known here.
      if (enc) h.delete('Content-Length');
      return makeResponse(head ? null : hit.body, 200, h, false);
    }
  }

  let obj: StoredObject | null = null;
  let encoding: string | null = builtEncoding;
  if (tryBr) {
    obj = await storage.get(key + '.br');
    if (obj) encoding = 'br';
  }
  if (!obj) {
    let range: ByteRange | undefined;
    if (rangeReq === 'invalid') return plain(416, 'Range not satisfiable');
    if (rangeReq && !builtEncoding) range = rangeReq;
    obj = await storage.get(key, range ? { range } : undefined);
  }
  if (!obj) return plain(404, 'Not found');

  const h = baseHeaders(new Headers());
  h.set('Content-Type', contentTypeFor(typeKey));
  if (encoding) h.set('Content-Encoding', encoding);
  if (varies) h.set('Vary', 'Accept-Encoding');
  if (obj.etag) h.set('ETag', encoding === 'br' && !builtEncoding ? obj.etag.replace(/"$/, '-br"') : obj.etag);
  if (kind === 'entry') {
    h.set('Cache-Control', 'no-cache');
  } else {
    h.set('Cache-Control', `public, max-age=${YEAR}, immutable`);
  }
  if (isDoc || typeKey.endsWith('.html')) {
    h.set('Content-Security-Policy', gameCsp(config.portalOrigins));
  }
  if (!encoding && kind === 'asset') h.set('Accept-Ranges', 'bytes');

  if (notModified(request, h.get('ETag'))) {
    cancelBody(obj);
    return makeResponse(null, 304, h, false);
  }

  let status = 200;
  if (obj.range && obj.size !== undefined) {
    status = 206;
    h.set('Content-Range', `bytes ${obj.range.offset}-${obj.range.offset + obj.range.length - 1}/${obj.size}`);
    h.set('Content-Length', String(obj.range.length));
  } else if (obj.size !== undefined) {
    h.set('Content-Length', String(obj.size));
  }

  if (head) {
    cancelBody(obj);
    return makeResponse(null, status, h, !!encoding);
  }

  const res = makeResponse(obj.body as BodyInit, status, h, !!encoding);
  if (cacheKey && cache && status === 200) {
    const stored = res.clone();
    const sh = new Headers(stored.headers);
    sh.delete('Vary');
    const put = cache.put(cacheKey, makeResponse(stored.body, 200, sh, !!encoding)).catch(() => {});
    if (opts.waitUntil) opts.waitUntil(put);
  }
  return res;
}

function notModified(request: Request, etag: string | null): boolean {
  const inm = request.headers.get('If-None-Match');
  if (!inm || !etag) return false;
  const strip = (t: string) => t.trim().replace(/^W\//, '');
  return inm.split(',').some((t) => t.trim() === '*' || strip(t) === strip(etag));
}
