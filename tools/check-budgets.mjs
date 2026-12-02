#!/usr/bin/env node
/**
 * Page-weight budgets per page type, compressed, before any interaction
 * (plan §5.3). Fails CI when a page goes over.
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { brotliCompressSync, constants } from 'node:zlib';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const KB = 1024;
const BUDGET = {
  home: { html: 30, css: 15, js: 25, lcp: 40, requests: 25, total: 400 },
  hub: { html: 35, css: 15, js: 25, lcp: 40, requests: 30, total: 350 },
  game: { html: 25, css: 15, js: 30, lcp: 50, requests: 20, total: 300 },
};
const br = (buf) => brotliCompressSync(buf, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }).length;
const compressible = (p) => /\.(html|css|js|mjs|json|svg|txt|xml)$/.test(p);

async function size(url) {
  const p = join(DIST, url.replace(/^\//, ''));
  if (!existsSync(p)) return { bytes: 0, missing: true };
  const buf = await readFile(p);
  return { bytes: compressible(p) ? br(buf) : buf.length };
}

async function jsClosure(entry, seen = new Set()) {
  if (seen.has(entry)) return seen;
  seen.add(entry);
  const p = join(DIST, entry.replace(/^\//, ''));
  if (!existsSync(p)) return seen;
  const src = await readFile(p, 'utf8');
  const dir = entry.slice(0, entry.lastIndexOf('/') + 1);
  for (const m of src.matchAll(/(?:import|from)\s*\(?\s*["'`](\.{1,2}\/[^"'`]+\.js)["'`]/g)) {
    await jsClosure(new URL(m[1], 'http://x' + dir).pathname, seen);
  }
  return seen;
}

async function measure(type, page) {
  const html = await readFile(join(DIST, page), 'utf8');
  const res = { html: br(Buffer.from(html)), css: 0, js: 0, lcp: 0, other: 0, requests: 1, thirdParty: [] };
  const missing = [];
  for (const m of html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)) { res.css += (await size(m[1])).bytes; res.requests++; }
  const js = new Set();
  for (const m of html.matchAll(/<script[^>]*src="([^"]+)"/g)) await jsClosure(m[1], js);
  for (const f of js) { res.js += (await size(f)).bytes; res.requests++; }
  for (const m of html.matchAll(/<link[^>]*rel="preload"[^>]*href="([^"]+)"/g)) { res.other += (await size(m[1])).bytes; res.requests++; }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (/loading="lazy"/.test(tag)) continue;
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src) continue;
    const s = await size(src);
    if (s.missing) missing.push(src);
    if (/fetchpriority="high"/.test(tag)) res.lcp = Math.max(res.lcp, s.bytes);
    else res.other += s.bytes;
    res.requests++;
  }
  for (const m of html.matchAll(/<(script|img|iframe|source|link)\b[^>]*>/g)) {
    if (m[1] === 'link' && /rel="(canonical|alternate)"/.test(m[0])) continue;
    for (const u of m[0].matchAll(/\s(?:src|href|srcset)="((?:https?:)?\/\/[^"\s]+)/g)) res.thirdParty.push(u[1]);
  }
  res.total = res.html + res.css + res.js + res.lcp + res.other;
  const b = BUDGET[type];
  const fails = [];
  for (const k of ['html', 'css', 'js', 'lcp', 'total']) if (res[k] > b[k] * KB) fails.push(`${k} ${(res[k] / KB).toFixed(1)} KB > ${b[k]} KB`);
  if (res.requests > b.requests) fails.push(`requests ${res.requests} > ${b.requests}`);
  if (res.thirdParty.length) fails.push(`third-party: ${res.thirdParty.join(', ')}`);
  return { type, page, res, fails, missing };
}

const first = async (dir) => {
  const p = join(DIST, dir);
  if (!existsSync(p)) return undefined;
  for (const e of (await readdir(p)).sort()) if ((await stat(join(p, e))).isDirectory()) return `${dir}/${e}/index.html`;
};
const targets = [['home', 'index.html'], ['hub', await first('c')], ['game', await first('games')]].filter(([, p]) => p);
let failed = false;
for (const [type, page] of targets) {
  const { res, fails, missing } = await measure(type, page);
  const f = (n) => `${(n / KB).toFixed(1)}`.padStart(6);
  console.log(`${type.padEnd(5)} ${page.padEnd(32)} html${f(res.html)}  css${f(res.css)}  js${f(res.js)}  lcp${f(res.lcp)}  total${f(res.total)} KB  req ${res.requests}`);
  if (missing.length) console.warn(`      warning: missing images (run intake to generate media): ${missing.join(', ')}`);
  for (const x of fails) console.error(`      OVER BUDGET: ${x}`);
  if (fails.length) failed = true;
}
if (targets.length < 3) console.warn('warning: not every page type exists yet (hubs need 8 games in a genre).');
process.exit(failed ? 1 : 0);
