#!/usr/bin/env node
/**
 * Bundles shim/src/shim.js (with web-vitals) into shim/dist/shim.js.
 * Also writes shim/dist/shim.txt, the same bytes, which the game-host Worker
 * imports as text (Wrangler's default Text rule covers *.txt).
 *
 *   node tools/build-shim.mjs
 */
import { build } from 'esbuild';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = '__SL_PORTAL_ORIGINS__';
const GZIP_BUDGET = 8 * 1024;

export async function buildShim({ quiet = false } = {}) {
  const res = await build({
    entryPoints: [join(root, 'shim/src/shim.js')],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['chrome100', 'firefox100', 'safari15'],
    legalComments: 'none',
    write: false,
    logLevel: 'warning',
  });
  const code = res.outputFiles[0].text;
  if (!code.includes(TOKEN)) throw new Error(`shim bundle lost the ${TOKEN} token`);
  const out = join(root, 'shim/dist');
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'shim.js'), code);
  writeFileSync(join(out, 'shim.txt'), code);
  const gz = gzipSync(code, { level: 9 }).length;
  if (!quiet) {
    console.log(`shim/dist/shim.js  ${(code.length / 1024).toFixed(1)} KB raw, ${(gz / 1024).toFixed(1)} KB gzip`);
  }
  if (gz > GZIP_BUDGET) {
    throw new Error(`shim is ${gz} bytes gzipped, over the ${GZIP_BUDGET} byte budget`);
  }
  return code;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  buildShim().catch((e) => {
    console.error(e.message || e);
    process.exit(1);
  });
}
