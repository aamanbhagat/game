#!/usr/bin/env node
// Bundles the Emberfox source (game-dev/emberfox) and three.js into one file
// in games-src/emberfox, so the game makes no outside requests.
import { build } from 'esbuild';
import { copyFile, stat } from 'node:fs/promises';
import { brotliCompressSync } from 'node:zlib';
import { readFileSync } from 'node:fs';

const out = new URL('../games-src/emberfox/game.js', import.meta.url).pathname;
await build({
  entryPoints: [new URL('../game-dev/emberfox/main.js', import.meta.url).pathname],
  outfile: out, bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'none',
});
await copyFile(new URL('../node_modules/three/LICENSE', import.meta.url), new URL('../games-src/emberfox/THREE-LICENSE.txt', import.meta.url));
const raw = (await stat(out)).size, br = brotliCompressSync(readFileSync(out)).length;
console.log(`emberfox: game.js ${(raw / 1024).toFixed(0)} KB (${(br / 1024).toFixed(0)} KB brotli)`);
