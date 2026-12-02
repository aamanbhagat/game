#!/usr/bin/env node
// Builds the games that have a source folder in game-dev/ into games-src/:
//   emberfox: bundles game-dev/emberfox with three.js into one game.js
//   pinchquake: bundles game-dev/pinchquake with three.js into one game.js
//   deep-salvage, orbital-salvagers, rally-sprint, skyline-transit, wildfire-command,
//   shadow-protocol: three.js games, bundled the same way once their source exists
//   chess:    bundles game-dev/chess with chess.js, copies the Stockfish
//             engine (GPL-3.0) and its licence next to it, and fills the page
// Every game folder ends up self-contained: no outside requests.
import { build } from 'esbuild';
import { copyFile, readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { brotliCompressSync } from 'node:zlib';
import { readFileSync } from 'node:fs';

const root = (p) => new URL('../' + p, import.meta.url).pathname;
const only = process.argv.slice(2);
const want = (n) => !only.length || only.includes(n);

async function bundle(name) {
  const out = root(`games-src/${name}/game.js`);
  await mkdir(root(`games-src/${name}`), { recursive: true });
  await build({ entryPoints: [root(`game-dev/${name}/main.js`)], outfile: out, bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'none' });
  const raw = (await stat(out)).size, br = brotliCompressSync(readFileSync(out)).length;
  console.log(`${name}: game.js ${(raw / 1024).toFixed(0)} KB (${(br / 1024).toFixed(0)} KB brotli)`);
}

if (want('emberfox')) {
  await bundle('emberfox');
  await copyFile(root('node_modules/three/LICENSE'), root('games-src/emberfox/THREE-LICENSE.txt'));
}
if (want('pinchquake')) {
  await bundle('pinchquake');
  await copyFile(root('node_modules/three/LICENSE'), root('games-src/pinchquake/THREE-LICENSE.txt'));
}
// Further three.js games: each is bundled once its game-dev/<name>/main.js exists.
for (const name of ['deep-salvage', 'orbital-salvagers', 'rally-sprint', 'skyline-transit', 'wildfire-command', 'shadow-protocol']) {
  if (!want(name)) continue;
  try { await stat(root(`game-dev/${name}/main.js`)); } catch { if (only.includes(name)) console.log(`${name}: no game-dev/${name}/main.js yet`); continue; }
  await bundle(name);
  await copyFile(root('node_modules/three/LICENSE'), root(`games-src/${name}/THREE-LICENSE.txt`));
}
if (want('chess')) {
  await bundle('chess');
  const eng = root('games-src/chess/engine');
  await mkdir(eng, { recursive: true });
  for (const f of ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm']) await copyFile(root(`node_modules/stockfish/bin/${f}`), `${eng}/${f}`);
  await copyFile(root('node_modules/stockfish/Copying.txt'), `${eng}/COPYING.txt`);
  await writeFile(`${eng}/README.txt`, 'Stockfish 19 (lite, single-threaded WebAssembly build) from stockfish.js 19.0.1 by Nathan Rugg,\nunmodified. Stockfish is free software under the GNU General Public License v3 (see COPYING.txt).\nSource: https://github.com/official-stockfish/Stockfish and https://github.com/nmrugg/stockfish.js\n');
  await copyFile(root('node_modules/chess.js/LICENSE'), root('games-src/chess/CHESSJS-LICENSE.txt')).catch(() => {});
  const css = (await readFile(root('games-src/snake/index.html'), 'utf8')).match(/<style>([\s\S]*?)\/\* ---- Snake ---- \*\//)[1];
  const html = (await readFile(root('game-dev/chess/index.html'), 'utf8')).replace('/*BASE_CSS*/', css);
  await writeFile(root('games-src/chess/index.html'), html);
}
