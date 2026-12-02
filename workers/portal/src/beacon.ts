/**
 * Portal Worker: static assets from ./dist (Workers static assets) plus one
 * endpoint, POST /api/b, the first-party beacon (plan §7). Only /api/* runs
 * this code (run_worker_first); everything else is served by the asset layer.
 *
 * Privacy: no IP, no cookies, no identifiers are stored. Country comes from
 * Cloudflare's request.cf.country, the browser family from the User-Agent.
 */

export interface Env {
  ASSETS: Fetcher;
  BEACON: AnalyticsEngineDataset;
  /** Optional comma list of extra origins allowed to post beacons (e.g. a preview host). */
  BEACON_ORIGINS?: string;
}

export const MAX_BEACON_BYTES = 2048;
export const EVENTS = ['view', 'play_tap', 'play_start', 'played_10s', 'vital', 'game_vital', 'exit', 'error'] as const;
export const METRICS = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const;
export const RATINGS = ['good', 'needs-improvement', 'poor'] as const;
export const PAGE_TYPES = ['home', 'hub', 'game', 'collection', 'other'] as const;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface Beacon {
  e: (typeof EVENTS)[number];
  p: (typeof PAGE_TYPES)[number];
  g?: string;
  /** Metric name for vital/game_vital; a short error message for error. */
  m?: string;
  v?: number;
  r?: (typeof RATINGS)[number];
  n?: number;
  b?: 0 | 1;
  s?: 'page' | 'game';
}

const ALLOWED_KEYS = new Set(['e', 'p', 'g', 'm', 'v', 'r', 'n', 'b', 's']);

/** Strict validation; returns null for anything unexpected. */
export function parseBeacon(x: unknown): Beacon | null {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  const o = x as Record<string, unknown>;
  for (const k of Object.keys(o)) if (!ALLOWED_KEYS.has(k)) return null;
  const str = (v: unknown) => typeof v === 'string' && v.length > 0 && v.length <= 64;
  if (!str(o.e) || !(EVENTS as readonly string[]).includes(o.e as string)) return null;
  if (!(PAGE_TYPES as readonly string[]).includes(o.p as string)) return null;
  if (o.g !== undefined && (!str(o.g) || !SLUG_RE.test(o.g as string))) return null;
  const vital = o.e === 'vital' || o.e === 'game_vital';
  if (o.m !== undefined) {
    if (vital ? !(METRICS as readonly string[]).includes(o.m as string) : o.e !== 'error' || !str(o.m)) return null;
  }
  if (o.v !== undefined && (typeof o.v !== 'number' || !Number.isFinite(o.v) || o.v < 0 || o.v > 1e7)) return null;
  if (o.r !== undefined && !(RATINGS as readonly string[]).includes(o.r as string)) return null;
  if (o.n !== undefined && (typeof o.n !== 'number' || !Number.isInteger(o.n) || o.n < 0 || o.n > 1000)) return null;
  if (o.b !== undefined && o.b !== 0 && o.b !== 1) return null;
  if (o.s !== undefined && o.s !== 'page' && o.s !== 'game') return null;
  if (vital && (o.m === undefined || o.v === undefined)) return null;
  return o as unknown as Beacon;
}

export function browserFamily(ua: string | null): string {
  if (!ua) return 'other';
  if (/\bEdg(e|A|iOS)?\//.test(ua)) return 'edge';
  if (/\bSamsungBrowser\//.test(ua)) return 'samsung';
  if (/\bOPR\/|\bOpera\b/.test(ua)) return 'opera';
  if (/\bFirefox\/|\bFxiOS\//.test(ua)) return 'firefox';
  if (/\bCriOS\/|\bChrome\//.test(ua)) return 'chrome';
  if (/\bSafari\//.test(ua) && /\bVersion\//.test(ua)) return 'safari';
  return 'other';
}

function originAllowed(request: Request, env: Env): boolean {
  const self = new URL(request.url).origin;
  const origin = request.headers.get('Origin');
  if (origin) {
    if (origin === self) return true;
    const extra = (env.BEACON_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
    return extra.includes(origin);
  }
  return request.headers.get('Sec-Fetch-Site') === 'same-origin';
}

const empty = (status: number, extra?: Record<string, string>) =>
  new Response(null, { status, headers: { 'Cache-Control': 'no-store', ...extra } });

export async function handleBeacon(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') return empty(405, { Allow: 'POST' });
  if (!originAllowed(request, env)) return empty(403);
  const declared = Number(request.headers.get('Content-Length') || '0');
  if (declared > MAX_BEACON_BYTES) return empty(413);

  // Read at most MAX_BEACON_BYTES + 1 bytes, whatever Content-Length said.
  const reader = request.body?.getReader();
  if (!reader) return empty(400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BEACON_BYTES) {
      reader.cancel().catch(() => {});
      return empty(413);
    }
    chunks.push(value);
  }
  const buf = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) {
    buf.set(c, off);
    off += c.byteLength;
  }
  let json: unknown;
  try {
    json = JSON.parse(new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(buf));
  } catch {
    return empty(400);
  }
  const b = parseBeacon(json);
  if (!b) return empty(400);

  const cf = (request as Request & { cf?: IncomingRequestCfProperties }).cf;
  const country = typeof cf?.country === 'string' ? cf.country : 'XX';
  env.BEACON.writeDataPoint({
    blobs: [b.e, b.p, b.g ?? '', b.m ?? '', b.r ?? '', country, browserFamily(request.headers.get('User-Agent'))],
    doubles: [b.v ?? 0, b.n ?? 0, b.b ?? 0],
    indexes: [b.e],
  });
  return empty(204);
}
