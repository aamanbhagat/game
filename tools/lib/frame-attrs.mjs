/**
 * Loads the iframe attributes from src/lib/frame.ts (the single source of
 * truth shared with the portal's play facade), so test harnesses embed games
 * exactly like the portal does.
 */
import { transform } from 'esbuild';
import { existsSync, readFileSync, renameSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
let cached = null;

/** @returns {Promise<{sandbox: (extra?: string[]) => string, allow: string, referrerPolicy: string, protocolVersion: number, media: any}>} */
export async function frameAttrs() {
  if (cached) return cached;
  const src = readFileSync(join(ROOT, 'src/lib/frame.ts'), 'utf8');
  const { code } = await transform(src, { loader: 'ts', format: 'esm', target: 'node22' });
  const dir = join(ROOT, 'node_modules/.cache/shortlist');
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `frame-${createHash('sha1').update(code).digest('hex').slice(0, 12)}.mjs`);
  if (!existsSync(file)) {
    writeFileSync(`${file}.${process.pid}.tmp`, code);
    renameSync(`${file}.${process.pid}.tmp`, file);
  }
  const m = await import(pathToFileURL(file).href);
  cached = {
    sandbox: (extra = []) => m.sandboxFor(extra),
    allow: m.ALLOW,
    referrerPolicy: m.REFERRER_POLICY,
    protocolVersion: m.PROTOCOL_VERSION,
    media: m.media,
  };
  return cached;
}
