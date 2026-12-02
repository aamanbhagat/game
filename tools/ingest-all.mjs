#!/usr/bin/env node
/**
 * Runs intake for every games-src/{slug}/ that has an index.html.
 * Idempotent: a build whose content hash equals the latest ingested version's
 * reuses that version (v1 on first ingest) and skips media generation unless
 * --refresh-media is given; changed content gets the next version.
 *
 *   node tools/ingest-all.mjs [--no-media] [--refresh-media] [--upload --bucket NAME] [slug…]
 */
import { existsSync, readdirSync, statSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { intake, IntakeError } from './intake.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'games-src');

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    'no-media': { type: 'boolean' },
    'refresh-media': { type: 'boolean' },
    upload: { type: 'boolean' },
    bucket: { type: 'string' },
    exception: { type: 'boolean' },
  },
});

const slugs = existsSync(SRC)
  ? readdirSync(SRC).filter((d) => statSync(join(SRC, d)).isDirectory() && existsSync(join(SRC, d, 'index.html'))).sort()
  : [];
const todo = positionals.length ? slugs.filter((s) => positionals.includes(s)) : slugs;
if (!todo.length) {
  console.log(`Nothing to ingest: no games-src/*/index.html${positionals.length ? ' matching ' + positionals.join(', ') : ''}.`);
  process.exit(0);
}

const rows = [];
for (const slug of todo) {
  console.log(`\n=== ${slug} ${'='.repeat(Math.max(0, 60 - slug.length))}`);
  try {
    // Hosts an editor has reviewed for this game (e.g. URLs inside a bundled licence text),
    // recorded next to the source so batch runs and CI apply the same decision.
    const cfgFile = join(ROOT, 'game-dev', slug, 'intake.json');
    const reviewed = existsSync(cfgFile) ? JSON.parse(readFileSync(cfgFile, 'utf8')) : {};
    const r = await intake(join(SRC, slug), {
      slug,
      allowHost: reviewed.allowHosts || [],
      media: !values['no-media'],
      refreshMedia: values['refresh-media'],
      upload: values.upload,
      bucket: values.bucket,
      exception: values.exception,
    });
    rows.push({ slug, ok: true, version: r.version, reused: r.reused, kb: r.manifest.firstFrame?.downloadKB, ms: r.manifest.firstFrame?.readyMs, warnings: r.warnings });
  } catch (e) {
    if (!(e instanceof IntakeError)) console.error(e);
    console.error(`Intake FAILED for ${slug}: ${e.message}`);
    rows.push({ slug, ok: false, error: e.message });
  }
}

console.log('\nSummary');
for (const r of rows) {
  if (r.ok) {
    console.log(`  ${r.slug.padEnd(20)} v${r.version}${(r.reused ? ' (unchanged)' : ' (new)').padEnd(12)}  ${String(r.kb ?? '?').padStart(5)} KB  ${String(r.ms ?? '?').padStart(5)} ms  ${r.warnings} warning(s)`);
  } else {
    console.log(`  ${r.slug.padEnd(20)} FAILED: ${r.error}`);
  }
}
process.exit(rows.some((r) => !r.ok) ? 1 : 0);
