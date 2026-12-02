#!/usr/bin/env node
/**
 * After `astro build`: hash every inline script, write dist/_headers with the
 * portal Content Security Policy (plan §5.2) and cache rules, and fail the
 * build if anything would break the policy (inline styles, third-party URLs).
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const cfg = await readFile(new URL('../src/site.config.ts', import.meta.url), 'utf8');
const gameDomain = cfg.match(/gameDomain:\s*'([^']+)'/)[1];
const origin = cfg.match(/origin:\s*'([^']+)'/)[1];
const local = process.env.SL_LOCAL_GAMES === '1';
const production = process.env.SL_ENV === 'production';

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const hashes = new Set();
const problems = [];
let pages = 0;
for await (const file of walk(DIST)) {
  if (!file.endsWith('.html')) continue;
  pages++;
  const html = await readFile(file, 'utf8');
  for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1] ?? '';
    if (/\ssrc=/.test(attrs)) continue;
    if (/type="?application\/(ld\+)?json/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(m[2]).digest('base64')}'`);
  }
  const rel = file.slice(DIST.length);
  if (/\sstyle="/.test(html)) problems.push(`${rel}: inline style attribute (blocked by style-src 'self')`);
  if (/<style[\s>]/.test(html)) problems.push(`${rel}: <style> block (blocked by style-src 'self')`);
  for (const m of html.matchAll(/<(?:script|link|img|iframe|source)\b[^>]*\s(?:src|href|srcset)="(https?:)?\/\/([^/"]+)/g)) {
    const host = m[2];
    if (`https://${host}` !== origin && !/rel="canonical"/.test(m[0])) problems.push(`${rel}: third-party resource ${host}`);
  }
}

if (hashes.size > 6) problems.push(`Too many distinct inline scripts (${hashes.size}); keep inline code to the theme and speculation-rules blocks.`);

const vercel = process.env.SL_TARGET === 'vercel' || process.env.VERCEL === '1';
const frameSrc = vercel ? "'self'" : local ? 'http://*.localhost:8787' : `https://*.${gameDomain}`;
const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')}`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  `frame-src ${frameSrc}`,
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
].join('; ');

const headers = `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()
  Cross-Origin-Opener-Policy: same-origin${production ? '' : '\n  X-Robots-Tag: noindex'}
/_astro/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/media/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400
`;
await writeFile(join(DIST, '_headers'), headers);
console.log(`postbuild: ${pages} pages, ${hashes.size} inline script hash(es), _headers written${production ? '' : ' (non-production: noindex)'}.`);
if (problems.length) {
  console.error('postbuild: policy problems:\n  ' + problems.join('\n  '));
  process.exit(1);
}
