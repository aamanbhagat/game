/**
 * Cloudflare Worker entry for the game host: *-play.{GAME_DOMAIN}/*
 * One wildcard DNS record and one route map every game host to its folder in
 * the GAMES R2 bucket. All logic lives in handler.ts, shared with the local
 * dev server (tools/dev-game-host.mjs).
 */
import { handle, type GameStorage, type HostConfig, type StoredObject } from './handler';
// Built by `node tools/build-shim.mjs` (Wrangler runs it via build.command).
import shimSource from '../../../shim/dist/shim.txt';

export interface Env {
  GAMES: R2Bucket;
  /** Comma-separated portal origins allowed to frame games. */
  PORTAL_ORIGINS: string;
  /** Portal base URL, e.g. https://shortlist.example */
  PORTAL_URL: string;
  /** Registrable domain game hosts live under, e.g. shortlist.example */
  GAME_DOMAIN: string;
}

function r2Storage(bucket: R2Bucket): GameStorage {
  return {
    async get(key, options) {
      let range: R2Range | undefined;
      const r = options?.range;
      if (r) {
        if (r.suffix !== undefined) range = { suffix: r.suffix };
        else if (r.length !== undefined) range = { offset: r.offset ?? 0, length: r.length };
        else range = { offset: r.offset ?? 0 };
      }
      const obj = await bucket.get(key, range ? { range } : undefined);
      if (!obj) return null;
      const out: StoredObject = { body: obj.body, size: obj.size, etag: obj.httpEtag };
      if (range && obj.range) {
        const rr = obj.range as { offset?: number; length?: number; suffix?: number };
        let offset: number;
        let length: number;
        if (rr.suffix !== undefined) {
          length = Math.min(rr.suffix, obj.size);
          offset = obj.size - length;
        } else {
          offset = rr.offset ?? 0;
          length = rr.length ?? obj.size - offset;
        }
        out.range = { offset, length };
      }
      return out;
    },
  };
}

let cachedConfig: { key: string; config: HostConfig } | null = null;
function configFor(env: Env): HostConfig {
  const key = `${env.PORTAL_ORIGINS}|${env.PORTAL_URL}|${env.GAME_DOMAIN}`;
  if (cachedConfig?.key !== key) {
    cachedConfig = {
      key,
      config: {
        portalOrigins: env.PORTAL_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean),
        portalUrl: env.PORTAL_URL,
        gameDomain: env.GAME_DOMAIN,
        shimSource,
      },
    };
  }
  return cachedConfig.config;
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    return handle(request, {
      storage: r2Storage(env.GAMES),
      cache: caches.default,
      config: configFor(env),
      waitUntil: (p) => ctx.waitUntil(p),
    });
  },
} satisfies ExportedHandler<Env>;
