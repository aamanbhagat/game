#!/usr/bin/env node
/**
 * Game health (plan §9): headless run of every game in .games-out/.
 * Each game is embedded in the harness page exactly like the portal does
 * (attributes from src/lib/frame.ts). Pass: `ready` within 5000 ms (warn over
 * 3000), no console errors inside the frame, no request to any host other
 * than the game's own origin.
 *
 *   node tools/smoke.mjs [slug…] [--root DIR]
 */
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { DEFAULT_GAMES_DIR, ensureDevHost } from './dev-game-host.mjs';
import { HARNESS_ORIGIN, startHarness, waitForMessage } from './lib/harness.mjs';
import { loadPlaywright } from './lib/media.mjs';

const FAIL_MS = 5000;
const WARN_MS = 3000;
/** Console "errors" Chrome logs for interventions in cross-origin frames. */
const BENIGN = [/^Blocked autofocusing on a .* in a cross-origin subframe/];

export async function smoke({ root = DEFAULT_GAMES_DIR, slugs = [] } = {}) {
  const dir = resolve(root);
  const all = existsSync(dir)
    ? readdirSync(dir).filter((s) => existsSync(join(dir, s, 'index.html'))).sort()
    : [];
  const games = slugs.length ? slugs : all;
  if (!games.length) {
    console.log(`No games in ${dir}. Run tools/intake.mjs first.`);
    return [];
  }
  const host = await ensureDevHost({ root: dir });
  const harness = await startHarness();
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const results = [];
  try {
    for (const slug of games) {
      const gameUrl = host.url(slug);
      const gameOrigin = new URL(gameUrl).origin;
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const r = { slug, readyMs: null, wallMs: null, errors: [], warnings: [], foreign: [], status: 'ok', notes: [] };
      page.on('console', (msg) => {
        if (msg.type() !== 'error') return;
        const loc = msg.location()?.url || '';
        if (loc.startsWith(HARNESS_ORIGIN)) return; // the harness page itself
        const text = msg.text().slice(0, 200);
        // Browser interventions, not game errors: reported, but do not fail the run.
        if (BENIGN.some((re) => re.test(text))) r.warnings.push(text);
        else r.errors.push(text);
      });
      page.on('pageerror', (err) => r.errors.push(String(err.message || err).slice(0, 200)));
      page.on('request', (req) => {
        const u = req.url();
        if (/^(data|blob|about):/.test(u)) return;
        const o = new URL(u).origin;
        if (o !== gameOrigin && o !== HARNESS_ORIGIN) r.foreign.push(u.slice(0, 120));
      });
      // Anything not the game or the harness is aborted, so nothing leaves the machine.
      await page.route('**/*', (route) => {
        const o = new URL(route.request().url()).origin;
        return o === gameOrigin || o === HARNESS_ORIGIN ? route.continue() : route.abort();
      });
      const t0 = Date.now();
      await page.goto(harness.url(gameUrl));
      const ready = await waitForMessage(page, 'ready', FAIL_MS + 1000);
      r.wallMs = Date.now() - t0;
      if (ready) r.readyMs = ready.ms;
      await page.waitForTimeout(1500); // catch errors right after the first frame
      const shimErrors = (await page.evaluate(() => window.__sl.messages.filter((m) => m.type === 'error'))).map((m) => m.message);
      for (const e of shimErrors) if (!r.errors.some((x) => x.includes(e))) r.errors.push(e);
      if (r.readyMs == null) {
        r.status = 'FAIL';
        r.notes.push('no ready message');
      } else if (r.readyMs > FAIL_MS) {
        r.status = 'FAIL';
        r.notes.push(`ready after ${r.readyMs} ms (> ${FAIL_MS})`);
      } else if (r.readyMs > WARN_MS) {
        r.status = 'warn';
        r.notes.push(`ready after ${r.readyMs} ms (> ${WARN_MS})`);
      }
      if (r.warnings.length) {
        if (r.status === 'ok') r.status = 'warn';
        r.notes.push(...[...new Set(r.warnings)].map((w) => `browser: ${w}`));
      }
      if (r.errors.length) {
        r.status = 'FAIL';
        r.notes.push(...r.errors.map((e) => `console: ${e}`));
      }
      if (r.foreign.length) {
        r.status = 'FAIL';
        r.notes.push(...r.foreign.map((u) => `foreign request: ${u}`));
      }
      results.push(r);
      await context.close();
    }
  } finally {
    await browser.close();
    await harness.close();
    await host.close();
  }
  return results;
}

function printTable(results) {
  const rows = [['game', 'ready ms', 'errors', 'foreign', 'status']];
  for (const r of results) rows.push([r.slug, r.readyMs ?? '—', r.errors.length, r.foreign.length, r.status]);
  const w = rows[0].map((_, i) => Math.max(...rows.map((row) => String(row[i]).length)));
  for (const [i, row] of rows.entries()) {
    console.log(row.map((c, j) => String(c).padEnd(w[j])).join('  '));
    if (i === 0) console.log(w.map((n) => '-'.repeat(n)).join('  '));
  }
  for (const r of results) for (const n of r.notes) console.log(`  ${r.slug}: ${n}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { root: { type: 'string' } } });
  const results = await smoke({ root: values.root, slugs: positionals });
  if (results.length) printTable(results);
  const failed = results.filter((r) => r.status === 'FAIL');
  console.log(failed.length ? `\n${failed.length} game(s) failed.` : `\nAll ${results.length} game(s) healthy.`);
  process.exit(failed.length ? 1 : 0);
}
