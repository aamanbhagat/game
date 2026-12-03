#!/usr/bin/env node
/**
 * Packs the Kenney models a game uses into one compressed GLB.
 *
 *   node tools/pack-models.mjs [slug…]     (no slug: every game-dev/<slug>/models.json)
 *
 * game-dev/<slug>/models.json:
 *   {
 *     "out": "models.glb",                       // optional; written to games-src/<slug>/
 *     "models": {
 *       "tree": "nature-kit/Models/GLTF format/tree_default.glb",
 *       "guard": { "src": "mini-characters/Models/GLB format/character-soldier.glb",
 *                  "anims": ["idle", "walk"] }  // keep only these clips (default: none)
 *     }
 *   }
 *
 * Paths are relative to assets-src/kenney/ (the unzipped packs, not committed; see
 * docs/kenney-assets.md). Each model becomes one top-level node named after its key, so
 * game-dev/shared/kenney.js can clone it by name. Kept animations are renamed
 * "<key>:<clip>". Textures and materials shared between models are stored once.
 */
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, dedup, prune, quantize, unpartition } from '@gltf-transform/functions';
import { readFileSync, existsSync, readdirSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KENNEY = join(ROOT, 'assets-src/kenney');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const fail = (m) => { console.error(`pack-models: ${m}`); process.exit(1); };

let slugs = process.argv.slice(2);
if (!slugs.length) slugs = readdirSync(join(ROOT, 'game-dev')).filter((s) => existsSync(join(ROOT, 'game-dev', s, 'models.json')));
if (!existsSync(KENNEY)) fail('assets-src/kenney/ is missing: unzip the Kenney packs there first (docs/kenney-assets.md).');

for (const slug of slugs) {
  const cfgPath = join(ROOT, 'game-dev', slug, 'models.json');
  if (!existsSync(cfgPath)) fail(`${slug}: no game-dev/${slug}/models.json`);
  const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
  const doc = new Document();
  doc.createBuffer();
  const scene = doc.createScene('models');
  for (const [key, entry] of Object.entries(cfg.models)) {
    const { src, anims = [] } = typeof entry === 'string' ? { src: entry } : entry;
    const file = join(KENNEY, src);
    if (!existsSync(file)) fail(`${slug}: ${key} → ${src} not found`);
    const part = await io.read(file);
    const proot = part.getRoot();
    // keep only the requested clips, renamed key:clip
    const have = proot.listAnimations().map((a) => a.getName());
    for (const want of anims) if (!have.includes(want)) fail(`${slug}: ${key} has no animation "${want}" (has: ${have.join(', ')})`);
    for (const a of proot.listAnimations()) { if (anims.includes(a.getName())) a.setName(`${key}:${a.getName()}`); else { for (const c of a.listChannels()) c.dispose(); for (const sm of a.listSamplers()) { const i = sm.getInput(), o = sm.getOutput(); sm.dispose(); if (i && !i.listParents().some((x) => x.propertyType !== 'Root')) i.dispose(); if (o && !o.listParents().some((x) => x.propertyType !== 'Root')) o.dispose(); } a.dispose(); } }
    // wrap the model's scene in one node named after the key
    const pscene = proot.getDefaultScene() || proot.listScenes()[0];
    const holder = part.createNode(key);
    for (const n of pscene.listChildren()) { pscene.removeChild(n); holder.addChild(n); }
    pscene.addChild(holder);
    const map = mergeDocuments(doc, part);
    scene.addChild(map.get(holder));
  }
  for (const s of doc.getRoot().listScenes()) if (s !== scene) s.dispose();
  doc.getRoot().setDefaultScene(scene);
  await doc.transform(unpartition(), dedup(), prune({ keepLeaves: true, keepAttributes: false }), quantize({ quantizeTexcoord: 12 }));
  const out = join(ROOT, 'games-src', slug, cfg.out || 'models.glb');
  mkdirSync(dirname(out), { recursive: true });
  await io.write(out, doc);
  const raw = statSync(out).size, br = brotliCompressSync(readFileSync(out)).length;
  const r = doc.getRoot();
  console.log(`${slug}: ${cfg.out || 'models.glb'} ${(raw / 1024).toFixed(0)} KB (${(br / 1024).toFixed(0)} KB brotli), ${Object.keys(cfg.models).length} models, ${r.listMeshes().length} meshes, ${r.listTextures().length} textures, ${r.listAnimations().length} clips`);
}
