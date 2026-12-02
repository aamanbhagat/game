#!/usr/bin/env node
/**
 * Game intake (plan §5.3): validate the build → scan for external hosts →
 * insert our shim → generate posters → upload to R2 → scaffold the page file.
 *
 *   node tools/intake.mjs <buildDir> --slug <slug> [--version N] [--exception]
 *        [--no-media] [--refresh-media] [--upload --bucket NAME]
 *        [--allow-host HOST]... [--force] [--out DIR] [--no-scaffold]
 *
 * Output (mirrors the R2 keys the game host reads):
 *   .games-out/{slug}/v{N}/…        copy of the build (+ .br siblings)
 *   .games-out/{slug}/index.html    entry page with <base> and the shim inserted
 *   .games-out/{slug}/manifest.json
 *   public/media/{slug}/…           posters, og image, screenshots
 *   src/content/games/{slug}.md     scaffold (only if missing; never edited), draft: true
 */
import { parseArgs } from 'node:util';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { brotliCompressSync, brotliDecompressSync, gunzipSync, constants as zc } from 'node:zlib';
import {
  existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadHandler } from './dev-game-host.mjs';
import { scanBinary, scanText, stripSdkScripts } from './lib/scan.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KB = 1024;
const MB = 1024 * 1024;
export const LIMITS = { firstFrame: 4 * MB, total: 10 * MB, totalException: 15 * MB, file: 25 * MB };

const ALLOWED_EXT = new Set([
  'html', 'htm', 'js', 'mjs', 'css', 'json', 'map', 'webmanifest', 'txt', 'xml', 'csv', 'tsv',
  'wasm', 'data', 'pck', 'unityweb', 'mem', 'bin', 'symbols',
  'png', 'jpg', 'jpeg', 'webp', 'avif', 'gif', 'svg', 'ico', 'cur', 'ktx2', 'basis',
  'mp3', 'ogg', 'oga', 'opus', 'wav', 'm4a', 'aac', 'flac', 'mid', 'midi', 'webm', 'mp4',
  'woff', 'woff2', 'ttf', 'otf', 'fnt', 'atlas', 'glb', 'gltf',
]);
const TEXT_EXT = new Set(['html', 'htm', 'js', 'mjs', 'css', 'json', 'webmanifest', 'txt', 'xml', 'svg', 'csv', 'tsv', 'atlas', 'fnt', 'gltf']);
const NOEXT_OK = /^(LICENSE|LICENCE|COPYING|NOTICE|README|AUTHORS|CREDITS)$/i;
const JUNK = /^(\.DS_Store|Thumbs\.db|desktop\.ini)$/i;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function extOf(p) {
  const name = p.slice(p.lastIndexOf('/') + 1);
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const fmtKB = (b) => `${(b / KB).toFixed(1)} KB`;
const fmtMB = (b) => (b < MB ? fmtKB(b) : `${(b / MB).toFixed(2)} MB`);

export class IntakeError extends Error {}

/** Compressed size of the shim as the CDN sends it. */
function shimBr() {
  try {
    return brotliCompressSync(readFileSync(join(ROOT, 'shim/dist/shim.js'))).length;
  } catch {
    return 5 * KB;
  }
}

function walk(dir, base = dir, out = [], skipped = []) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, ent.name);
    const rel = relative(base, abs).split(sep).join('/');
    if (ent.name.startsWith('.') || ent.name === '__MACOSX' || JUNK.test(ent.name)) {
      skipped.push(rel);
      continue;
    }
    const st = lstatSync(abs);
    if (st.isSymbolicLink()) throw new IntakeError(`symbolic link in build: ${rel}`);
    if (st.isDirectory()) walk(abs, base, out, skipped);
    else if (st.isFile()) out.push({ rel, abs, size: st.size });
  }
  return { files: out, skipped };
}

/** Inserts <base> and the shim as the first elements of <head>. */
export function makeEntry(html, version) {
  const inject = `<base href="/v${version}/"><script src="/__sl/shim.js"></script>`;
  html = html.replace(/<base\b[^>]*>/gi, '');
  const head = /<head\b[^>]*>/i.exec(html);
  if (head) return html.slice(0, head.index + head[0].length) + inject + html.slice(head.index + head[0].length);
  const root = /<html\b[^>]*>/i.exec(html);
  if (root) return html.slice(0, root.index + root[0].length) + `<head>${inject}</head>` + html.slice(root.index + root[0].length);
  const doctype = /<!doctype[^>]*>/i.exec(html);
  const at = doctype ? doctype.index + doctype[0].length : 0;
  return html.slice(0, at) + inject + html.slice(at);
}

function detectEngine(files, texts) {
  const names = files.map((f) => f.rel);
  const any = (re) => [...texts.values()].some((t) => re.test(t));
  if (names.some((n) => n.endsWith('.pck'))) return 'Godot';
  if (names.some((n) => /\.loader\.js$/.test(n)) || any(/createUnityInstance|UnityLoader/)) return 'Unity';
  if (names.some((n) => /dmloader\.js$/.test(n))) return 'Defold';
  if (any(/\bc3runtime\b|\bC3_RUNTIME|c2runtime/)) return 'Construct';
  if (any(/\bPhaser\.(Game|AUTO)\b/)) return 'Phaser';
  if (any(/\bPIXI\.Application\b|pixi\.js/i)) return 'PixiJS';
  if (any(/THREE\.WebGLRenderer|three\.module/)) return 'three.js';
  if (any(/\bpc\.Application\b|playcanvas/i)) return 'PlayCanvas';
  if (any(/\bBABYLON\.Engine\b/)) return 'Babylon.js';
  return 'HTML5 (vanilla JS)';
}

function titleFromSlug(slug) {
  return slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function scaffold(slug, version, engine, downloadKB, today) {
  const y = (s) => JSON.stringify(s);
  const title = `TODO ${titleFromSlug(slug)}`.slice(0, 40);
  const description =
    'TODO: hand-written meta description, 140 to 155 characters, saying what the game is, how it plays and why it is worth a try.';
  return `---
# Scaffolded by tools/intake.mjs on ${today}. Replace every TODO, check every
# value marked "# TODO", then set draft: false.
title: ${y(title)}
hook: ${y('TODO: one-line hook shown on cards')}
description: ${y(description)}
genre: puzzle # TODO: puzzle | arcade | strategy | idle
origin: original # TODO: original | open-source | licensed-free | licensed-paid (all but original need a review block)
licence:
  name: ${y('TODO: licence, e.g. MIT or "Our own game"')}
  # url: https://…
  # sourceUrl: https://…
developer:
  name: ${y('TODO: developer name')}
  # url: https://…
released: ${today} # TODO: first release date
updated: ${today} # TODO: date of this build
published: ${today} # TODO: date the game goes live on the portal
engine: ${y(engine)}
downloadKB: ${downloadKB} # measured at intake (compressed bytes before the first frame)
session: ${y('TODO: typical session, e.g. 2–5 min')}
sessionClass: short # TODO: short | medium | long
players: "1"
devices: all # TODO: all | desktop-only
gamepad: false # TODO
saves: ${y('TODO: e.g. Progress saves in this browser')}
controls:
  keyboard: ${y('TODO: keyboard controls')}
  mouse: ${y('TODO: mouse controls')}
  touch: ${y('TODO: touch controls')}
contentNotes: ${y('TODO: content notes, e.g. None')}
accessibility:
  oneHanded: false # TODO
  withoutSound: true # TODO
  withoutColour: false # TODO
  withoutTimePressure: false # TODO
  # notes: …
flashingWarning: false # TODO: check for flashing
aspect: 1.6 # TODO: play area width / height
orientation: any # TODO: any | landscape | portrait
buildVersion: ${version}
similar: []
screenshots:
  - src: /media/${slug}/shot-1.avif
    alt: ${y('TODO: describe the first screenshot')}
  - src: /media/${slug}/shot-2.avif
    alt: ${y('TODO: describe the second screenshot')}
# review: # required unless origin is original
#   date: ${today}
#   scores: { fun: 0, originality: 0, polish: 0, depth: 0, phone: 0, clarity: 0 }
sandboxExtra: []
faq: []
draft: true
---

TODO: the editor's take (licensed and open-source games, 80–150 words, written
after playing) or "About this game" for our own originals.
`;
}

function printFindings(findings, log) {
  const errors = findings.filter((f) => f.level === 'error');
  const warns = findings.filter((f) => f.level === 'warn');
  const show = (list, label, max = 40) => {
    if (!list.length) return;
    log(`\n${label} (${list.length}):`);
    for (const f of list.slice(0, max)) {
      log(`  ${f.file}${f.line ? ':' + f.line : ''}  [${f.code}] ${f.text}`);
      if (f.snippet && f.level === 'error') log(`      … ${f.snippet}`);
    }
    if (list.length > max) log(`  … and ${list.length - max} more`);
  };
  show(errors, 'BLOCKING');
  show(warns, 'Warnings');
  const cdn = [...new Set(errors.filter((f) => f.code === 'cdn').map((f) => f.text.replace(/^library loaded from a CDN: (\S+).*$/, '$1')))];
  if (cdn.length) {
    log('\nCDN libraries to download and bundle into the build (then load them with relative paths):');
    for (const u of cdn) log(`  ${u}`);
  }
}

function nextVersion(slugDir) {
  if (!existsSync(slugDir)) return 0;
  let max = 0;
  for (const d of readdirSync(slugDir)) {
    const m = /^v(\d+)$/.exec(d);
    if (m) max = Math.max(max, Number(m[1]));
  }
  return max;
}

/**
 * Runs intake. Returns a summary object; throws IntakeError on blocking issues.
 */
export async function intake(buildDir, opts) {
  const log = opts.quiet ? () => {} : (...a) => console.log(...a);
  const slug = opts.slug;
  if (!slug || !SLUG_RE.test(slug) || slug.length > 63) {
    throw new IntakeError('--slug is required: lowercase letters, digits and single hyphens (e.g. "block-drop")');
  }
  const build = resolve(buildDir);
  if (!existsSync(join(build, 'index.html'))) throw new IntakeError(`${build} has no index.html`);
  const outRoot = resolve(opts.out || join(ROOT, '.games-out'));
  const slugDir = join(outRoot, slug);
  const mediaDir = resolve(opts.mediaDir || join(ROOT, 'public/media', slug));
  const { isCompressible, contentTypeFor } = await loadHandler();

  log(`Intake: ${slug} from ${relative(process.cwd(), build) || '.'}`);

  // 1. Validate file types and sizes
  const { files, skipped } = walk(build);
  const findings = [];
  for (const s of skipped) findings.push({ level: 'warn', code: 'skipped', file: s, text: 'hidden/system file, not copied' });
  const fileSet = new Set(files.map((f) => f.rel));
  for (const f of files) {
    let ext = extOf(f.rel);
    if (ext === 'br' || ext === 'gz') {
      const inner = extOf(f.rel.slice(0, -ext.length - 1));
      if (!ALLOWED_EXT.has(inner)) findings.push({ level: 'error', code: 'type', file: f.rel, text: `.${ext} of a disallowed type (.${inner || 'none'})` });
      continue;
    }
    if (!ext && NOEXT_OK.test(f.rel.split('/').pop())) continue;
    if (!ALLOWED_EXT.has(ext)) findings.push({ level: 'error', code: 'type', file: f.rel, text: `file type .${ext || '(none)'} is not allowed` });
    if (/[?#%\\"<>]/.test(f.rel)) findings.push({ level: 'error', code: 'name', file: f.rel, text: 'file name has characters that break URLs' });
    else if (/[^\x21-\x7e]/.test(f.rel)) findings.push({ level: 'warn', code: 'name', file: f.rel, text: 'file name has spaces or non-ASCII characters' });
    if (f.size > LIMITS.file) findings.push({ level: 'error', code: 'size', file: f.rel, text: `file is ${fmtMB(f.size)} (max ${fmtMB(LIMITS.file)})` });
  }
  if (files.length > 2000) findings.push({ level: 'error', code: 'count', file: '.', text: `${files.length} files (max 2000)` });

  // 2. Read, strip other portals' SDK loaders, scan
  const allowHosts = new Set((opts.allowHost || []).map((h) => h.toLowerCase()));
  const contents = new Map(); // rel → Buffer (possibly modified)
  const texts = new Map();
  const removedSdks = [];
  const hosts = new Set();
  const origHashes = [];
  for (const f of files) {
    let buf = readFileSync(f.abs);
    origHashes.push(`${f.rel}\0${sha256(buf)}`);
    let ext = extOf(f.rel);
    if (ext === 'html' || ext === 'htm') {
      const { html, removed } = stripSdkScripts(buf.toString('utf8'));
      if (removed.length) {
        buf = Buffer.from(html, 'utf8');
        for (const r of removed) {
          removedSdks.push({ file: f.rel, ...r });
          findings.push({ level: 'warn', code: 'sdk-removed', file: f.rel, text: `removed ${r.name} SDK loader ${r.src}` });
        }
      }
      // Root-relative URLs bypass the versioned <base> and 404.
      const abs = /\b(?:src|href)\s*=\s*["']\/(?!\/)[^"']*/gi;
      let m;
      while ((m = abs.exec(html))) {
        findings.push({ level: 'error', code: 'absolute-path', file: f.rel, text: `root-relative URL ${m[0]} — use a relative path` });
      }
    }
    contents.set(f.rel, buf);
    let scanBuf = buf;
    let scanExt = ext;
    if (ext === 'br' || ext === 'gz') {
      scanExt = extOf(f.rel.slice(0, -ext.length - 1));
      try {
        scanBuf = ext === 'br' ? brotliDecompressSync(buf) : gunzipSync(buf);
      } catch {
        findings.push({ level: 'error', code: 'corrupt', file: f.rel, text: `cannot decompress .${ext} file` });
        continue;
      }
    }
    if (TEXT_EXT.has(scanExt)) {
      const src = scanBuf.toString('utf8');
      if (scanExt !== 'json' || src.length < 2 * MB) texts.set(f.rel, src);
      const r = scanText(f.rel, scanExt, src, { allowHosts });
      findings.push(...r.findings);
      for (const h of r.hosts) hosts.add(h);
    } else if (scanExt === 'wasm') {
      findings.push(...scanBinary(f.rel, scanBuf));
    }
  }
  const contentHash = sha256(origHashes.sort().join('\n'));

  // 3. Precompress and size
  const outFiles = []; // { rel, buf, br?: Buffer }
  let totalRaw = 0;
  let totalServed = 0;
  for (const f of files) {
    const buf = contents.get(f.rel);
    const ext = extOf(f.rel);
    const entry = { rel: f.rel, buf, sha256: sha256(buf) };
    const hasBuiltSibling = fileSet.has(f.rel + '.br') || fileSet.has(f.rel + '.gz');
    if (ext !== 'br' && ext !== 'gz' && isCompressible(f.rel) && buf.length >= KB && !hasBuiltSibling) {
      const br = brotliCompressSync(buf, {
        params: { [zc.BROTLI_PARAM_QUALITY]: 11, [zc.BROTLI_PARAM_SIZE_HINT]: buf.length, [zc.BROTLI_PARAM_LGWIN]: 24 },
      });
      if (br.length < buf.length * 0.95) entry.br = br;
    }
    totalRaw += buf.length;
    totalServed += entry.br ? entry.br.length : buf.length;
    outFiles.push(entry);
  }
  const totalLimit = opts.exception ? LIMITS.totalException : LIMITS.total;
  if (totalServed > totalLimit) {
    findings.push({
      level: 'error', code: 'size', file: '.',
      text: `build is ${fmtMB(totalServed)} compressed (limit ${fmtMB(totalLimit)}${opts.exception ? ', with --exception' : '; --exception raises it to 15 MB'})`,
    });
  }

  printFindings(findings, log);
  log(`\nSize: ${files.length} files, ${fmtMB(totalRaw)} raw, ${fmtMB(totalServed)} served (br where smaller); limit ${fmtMB(totalLimit)}`);
  const errors = findings.filter((f) => f.level === 'error');
  if (errors.length && !opts.allowBlocked) {
    throw new IntakeError(`${errors.length} blocking issue(s); nothing was written.`);
  }
  if (errors.length) log(`\n!! --allow-blocked: continuing despite ${errors.length} blocking issue(s). Test builds only; never upload.`);

  // 4. Version
  const manifestPath = join(slugDir, 'manifest.json');
  const prev = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : null;
  const history = prev?.history || [];
  let version;
  let reused = false;
  if (opts.version) {
    version = Number(opts.version);
    if (!Number.isInteger(version) || version < 1) throw new IntakeError('--version must be a positive integer');
    const was = history.find((h) => h.version === version);
    if (existsSync(join(slugDir, `v${version}`))) {
      if (was && was.contentHash === contentHash) reused = true;
      else if (!opts.force) {
        throw new IntakeError(`v${version} already exists with different content. Versioned assets are immutable (cached for a year); use a new version, or --force for a version that was never uploaded.`);
      }
    }
  } else if (prev && prev.contentHash === contentHash && existsSync(join(slugDir, `v${prev.version}`))) {
    version = prev.version;
    reused = true;
  } else {
    version = nextVersion(slugDir) + 1;
  }
  log(`\nVersion: v${version}${reused ? ' (same content as before, reused)' : ''}`);

  // 5. Write .games-out/{slug}/
  const vDir = join(slugDir, `v${version}`);
  rmSync(vDir, { recursive: true, force: true });
  const manifestFiles = [];
  for (const f of outFiles) {
    const dest = join(vDir, ...f.rel.split('/'));
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, f.buf);
    if (f.br) writeFileSync(dest + '.br', f.br);
    manifestFiles.push({ path: f.rel, size: f.buf.length, br: f.br ? f.br.length : undefined, sha256: f.sha256, type: contentTypeFor(f.rel.replace(/\.(br|gz)$/, '')) });
  }
  const entryHtml = makeEntry(contents.get('index.html').toString('utf8'), version);
  writeFileSync(join(slugDir, 'index.html'), entryHtml);
  const entryHash = sha256(entryHtml);

  const engine = detectEngine(files, texts);
  const today = new Date().toISOString().slice(0, 10);
  const prevSame = reused && prev && prev.version === version ? prev : null;
  const manifest = {
    slug,
    version,
    contentHash,
    entryHash,
    ingested: prevSame?.ingested || new Date().toISOString(),
    engine,
    totals: { files: files.length, raw: totalRaw, served: totalServed, limit: totalLimit, exception: !!opts.exception },
    firstFrame: prevSame?.firstFrame || null,
    removedSdks,
    externalHosts: [...hosts].sort(),
    allowedHosts: [...allowHosts],
    scanBypassed: errors.length ? true : undefined,
    warnings: findings.filter((f) => f.level === 'warn').length,
    files: manifestFiles,
    history: [...history.filter((h) => h.version !== version), { version, contentHash, ingested: prevSame?.ingested || new Date().toISOString() }].sort((a, b) => a.version - b.version),
  };
  const writeManifest = () => writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  writeManifest();
  log(`Wrote ${relative(ROOT, slugDir) || slugDir}/ (entry page + v${version}/, ${manifestFiles.filter((f) => f.br).length} .br siblings)`);

  // 6. Media + load measurement
  const mediaNames = ['poster.avif', 'poster-400.avif', 'og.jpg', 'shot-1.avif', 'shot-2.avif'];
  const haveMedia = mediaNames.every((n) => existsSync(join(mediaDir, n)));
  let gateFail = null;
  if (opts.media !== false && (!reused || !haveMedia || !manifest.firstFrame || opts.refreshMedia)) {
    const { captureGame } = await import('./lib/media.mjs');
    const byPath = new Map(manifestFiles.map((f) => [`/v${version}/${f.path}`, f.br ?? f.size]));
    // The entry page is compressed on the fly by the CDN; count it as brotli.
    byPath.set('/', brotliCompressSync(entryHtml).length);
    log('\nLoading the game in headless Chromium for media and load measurement…');
    const cap = await captureGame({
      slug,
      root: outRoot,
      mediaDir,
      sizeOf: (p) => (p === '/__sl/shim.js' ? shimBr() : byPath.get(decodeURI(p)) ?? null),
    });
    if (cap.readyMs == null) {
      gateFail = 'the game never sent `ready` (15 s timeout)';
    } else {
      manifest.firstFrame = { readyMs: cap.readyMs, wallMs: cap.wallMs, downloadKB: cap.downloadKB, files: cap.requested.length };
      writeManifest();
      log(`  time to ready: ${cap.readyMs} ms after shim start (${cap.wallMs} ms wall, incl. browser start-up of the page)`);
      log(`  downloadKB before first frame: ${cap.downloadKB} KB compressed (${cap.requested.length} requests; ${cap.transferKB} KB on the wire locally)`);
      if (cap.downloadKB * KB > LIMITS.firstFrame) gateFail = `${cap.downloadKB} KB before the first frame (load gate ${LIMITS.firstFrame / KB} KB)`;
      if (cap.readyMs > 5000) log(`  WARNING: ready took ${cap.readyMs} ms (load gate 5000 ms on this machine)`);
    }
    if (cap.consoleErrors.length) {
      log(`  console errors (${cap.consoleErrors.length}):`);
      for (const e of cap.consoleErrors.slice(0, 10)) log(`    ${e}`);
    }
    if (Object.keys(cap.media).length) {
      log(`  media → ${relative(ROOT, mediaDir)}/`);
      for (const [n, m] of Object.entries(cap.media)) log(`    ${n.padEnd(16)} ${fmtKB(m.bytes).padStart(9)}  q${m.quality}`);
    }
  } else if (opts.media !== false) {
    log('\nMedia and measurement unchanged (same build; --refresh-media to redo).');
  }
  if (manifest.firstFrame) log(`downloadKB: ${manifest.firstFrame.downloadKB}   time to ready: ${manifest.firstFrame.readyMs} ms`);

  // 7. Scaffold the page file
  if (opts.scaffold !== false) {
    const md = join(ROOT, 'src/content/games', `${slug}.md`);
    const dl = manifest.firstFrame?.downloadKB ?? Math.max(1, Math.round(totalServed / KB));
    if (!existsSync(md)) {
      mkdirSync(dirname(md), { recursive: true });
      writeFileSync(md, scaffold(slug, version, engine, dl, today));
      log(`Scaffolded ${relative(ROOT, md)} (draft: true; fill in the TODOs)`);
    } else {
      const src = readFileSync(md, 'utf8');
      // Never edit an existing page file (editors own it); just point out drift.
      const cur = /^buildVersion:\s*(\d+)/m.exec(src);
      if (cur && Number(cur[1]) !== version) log(`Note: ${relative(ROOT, md)} has buildVersion: ${cur[1]}; this build is v${version}`);
      const dk = /^downloadKB:\s*(\d+)/m.exec(src);
      if (dk && Number(dk[1]) !== dl) log(`Note: ${relative(ROOT, md)} has downloadKB: ${dk[1]}; measured now: ${dl}`);
    }
  }

  if (gateFail) throw new IntakeError(`Load gate failed: ${gateFail}. Output kept in ${relative(ROOT, slugDir)} for inspection; do not upload.`);

  // 8. Upload (entry page last, so a half-uploaded version is never live)
  if (opts.upload) {
    if (!opts.bucket) throw new IntakeError('--upload needs --bucket NAME');
    if (errors.length) throw new IntakeError('refusing to upload a build with blocking issues');
    const keys = [];
    for (const f of manifestFiles) {
      keys.push({ key: `${slug}/v${version}/${f.path}`, file: join(vDir, f.path), type: f.type });
      if (f.br) keys.push({ key: `${slug}/v${version}/${f.path}.br`, file: join(vDir, f.path + '.br'), type: f.type });
    }
    keys.push({ key: `${slug}/manifest.json`, file: manifestPath, type: 'application/json' });
    keys.push({ key: `${slug}/index.html`, file: join(slugDir, 'index.html'), type: 'text/html; charset=utf-8' });
    log(`\nUploading ${keys.length} objects to ${opts.localR2 ? 'local (wrangler dev) ' : ''}R2 bucket ${opts.bucket}…`);
    for (const k of keys) {
      const where = opts.localR2 ? '--local' : '--remote';
      const r = spawnSync('npx', ['wrangler', 'r2', 'object', 'put', `${opts.bucket}/${k.key}`, '--file', k.file, '--content-type', k.type, where], {
        stdio: ['ignore', 'ignore', 'pipe'],
        encoding: 'utf8',
        // --local writes the state `wrangler dev` of the game-host Worker reads.
        cwd: join(ROOT, 'workers/game-host'),
      });
      if (r.status !== 0) {
        if (r.stderr) console.error(r.stderr.trim());
        throw new IntakeError(`upload failed at ${k.key}; the entry page was not updated`);
      }
      log(`  ✓ ${k.key}`);
    }
  }

  return { slug, version, reused, contentHash, manifest, warnings: manifest.warnings };
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      slug: { type: 'string' },
      version: { type: 'string' },
      exception: { type: 'boolean' },
      'no-media': { type: 'boolean' },
      'refresh-media': { type: 'boolean' },
      'no-scaffold': { type: 'boolean' },
      upload: { type: 'boolean' },
      'local-r2': { type: 'boolean' },
      bucket: { type: 'string' },
      out: { type: 'string' },
      'media-dir': { type: 'string' },
      'allow-host': { type: 'string', multiple: true },
      'allow-blocked': { type: 'boolean' },
      force: { type: 'boolean' },
      quiet: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help || positionals.length !== 1) {
    console.log(`Usage: node tools/intake.mjs <buildDir> --slug <slug> [--version N] [--exception] [--no-media]
       [--refresh-media] [--upload --bucket NAME] [--allow-host HOST]... [--force] [--out DIR]

  --exception      allow up to 15 MB compressed instead of 10 MB
  --no-media       skip the headless load (posters, screenshots, downloadKB)
  --allow-host     an editor has reviewed references to HOST (warning instead of error)
  --force          overwrite an existing version folder with different content (never-uploaded only)
  --upload         upload the version, manifest and entry page (last) with wrangler
  --local-r2       with --upload: write to the local R2 state used by \`wrangler dev\` instead`);
    process.exit(values.help ? 0 : 2);
  }
  if (values['allow-blocked'] && values.upload) {
    console.error('--allow-blocked cannot be combined with --upload');
    process.exit(2);
  }
  try {
    await intake(positionals[0], {
      slug: values.slug,
      version: values.version,
      exception: values.exception,
      media: !values['no-media'],
      refreshMedia: values['refresh-media'],
      scaffold: !values['no-scaffold'],
      upload: values.upload,
      localR2: values['local-r2'],
      bucket: values.bucket,
      out: values.out,
      mediaDir: values['media-dir'],
      allowHost: values['allow-host'],
      allowBlocked: values['allow-blocked'],
      force: values.force,
      quiet: values.quiet,
    });
    console.log('\nIntake OK');
  } catch (e) {
    if (e instanceof IntakeError) {
      console.error(`\nIntake FAILED: ${e.message}`);
      process.exit(1);
    }
    throw e;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) main();
