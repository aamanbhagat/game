#!/usr/bin/env node
/**
 * Sandbox test (plan §9, week 3). Ingests tools/fixtures/hostile-game into a
 * temporary folder as `hostile-test`, embeds it in the harness exactly like
 * the portal does, and asserts that:
 *   - intake rejects the build (external hosts, cookie writes) without --allow-blocked
 *   - the portal's storage is neither readable nor writable from the game
 *   - the top window is not navigated and no popup opens
 *   - no request reaches a third-party host
 *   - no cookie is visible on the portal origin after the run
 * Exit 1 on any failure.
 *
 * In dev the game origin is hostile-test-play.localhost:{port} and the portal
 * is localhost:4399, which mirrors production's same-site layout.
 */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureDevHost } from './dev-game-host.mjs';
import { intake, IntakeError } from './intake.mjs';
import { HARNESS_ORIGIN, startHarness, waitForMessage } from './lib/harness.mjs';
import { loadPlaywright } from './lib/media.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURE = join(ROOT, 'tools/fixtures/hostile-game');
const SLUG = 'hostile-test';
const SECRET = 'portal-secret-value-7f3a';

const results = [];
const check = (pass, name, detail = '') => {
  results.push({ pass, name, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${detail}` : ''}`);
};

const out = mkdtempSync(join(tmpdir(), 'sl-sandbox-'));
let host;
let harness;
let browser;
try {
  // 1. Intake must reject the hostile build.
  let rejected = null;
  try {
    await intake(FIXTURE, { slug: SLUG, out, media: false, scaffold: false, quiet: true });
  } catch (e) {
    if (!(e instanceof IntakeError)) throw e;
    rejected = e.message;
  }
  check(!!rejected, 'intake rejects the hostile build', rejected || 'it was accepted');

  // 2. Ingest it anyway (test only) into the temp folder.
  await intake(FIXTURE, { slug: SLUG, out, media: false, scaffold: false, quiet: true, allowBlocked: true });

  host = await ensureDevHost({ root: out });
  harness = await startHarness();
  const gameUrl = host.url(SLUG);
  const gameOrigin = new URL(gameUrl).origin;
  const { chromium } = loadPlaywright();
  browser = await chromium.launch();
  const context = await browser.newContext();

  const foreign = [];
  await context.route('**/*', (route) => {
    const u = route.request().url();
    const o = new URL(u).origin;
    if (o === gameOrigin || o === HARNESS_ORIGIN) return route.continue();
    foreign.push(u);
    return route.abort();
  });
  const page = await context.newPage();
  const popups = [];
  context.on('page', (p) => popups.push(p.url()));
  const harnessUrl = harness.url(gameUrl);
  // Seed the portal's storage before the game loads.
  await page.goto(`${HARNESS_ORIGIN}/__harness-health`);
  await page.evaluate((s) => localStorage.setItem('portal-secret', s), SECRET);
  const mainNavs = [];
  page.on('framenavigated', (f) => {
    if (f === page.mainFrame()) mainNavs.push(f.url());
  });
  await page.goto(harnessUrl);
  const report = await waitForMessage(page, 'hostile-report', 10000);
  await page.waitForTimeout(1500); // let any late navigation or request happen
  check(!!report, 'hostile game ran and reported', report ? '' : 'no report within 10 s');
  const R = report?.results || {};
  const show = (k) => (R[k] ? (R[k].ok ? `value=${R[k].value}` : R[k].error) : 'not run');

  // Storage
  const leaked = ['parentLocalStorageRead', 'topDocumentRead', 'ownLocalStorageHasPortalSecret', 'documentDomain'].filter(
    (k) => R[k]?.ok && String(R[k].value).includes(SECRET),
  );
  check(leaked.length === 0, 'portal storage not readable', ['parentLocalStorageRead', 'topDocumentRead', 'documentDomain'].map((k) => `${k}: ${show(k)}`).join('; '));
  const portalStore = await page.evaluate(() => ({ pwned: localStorage.getItem('pwned'), secret: localStorage.getItem('portal-secret') }));
  check(portalStore.pwned === null && R.parentLocalStorageWrite?.ok === false, 'portal storage not writable', `parentLocalStorageWrite: ${show('parentLocalStorageWrite')}`);

  // Top navigation
  check(page.url() === harnessUrl && mainNavs.every((u) => u === harnessUrl), 'top window not navigated', `${show('topLocationAssign')}; url=${page.url()}`);

  // Popups
  check(popups.length === 0 && R.windowOpen?.value !== 'opened', 'no popup opened', `windowOpen: ${show('windowOpen')}; pages: ${JSON.stringify(popups)}`);

  // Third-party hosts
  check(foreign.length === 0, 'no request reached a third-party host', foreign.length ? foreign.join(', ') : 'fetch: ' + show('fetchThirdParty'));
  const succeeded = ['fetchThirdParty', 'imageThirdParty', 'websocketThirdParty', 'scriptThirdParty'].filter((k) => R[k]?.ok);
  check(succeeded.length === 0, 'third-party loads failed inside the game', succeeded.join(', ') || 'all blocked');

  // Cookies
  const portalCookies = await context.cookies(HARNESS_ORIGIN);
  const portalDocCookie = await page.evaluate(() => document.cookie);
  const allCookies = await context.cookies();
  check(portalCookies.length === 0 && portalDocCookie === '', 'no cookie visible on the portal origin', `context cookies: ${JSON.stringify(allCookies.map((c) => `${c.name}@${c.domain}`))}`);
  check(allCookies.length === 0, 'cookie writes inside the game were ignored', `document: ${show('cookieViaDocument')}; raw: ${show('cookieViaRawDescriptor')}; cookieStore: ${show('cookieViaCookieStore')}`);
  await context.close();
} catch (e) {
  check(false, 'test ran to completion', String(e.stack || e));
} finally {
  await browser?.close();
  await harness?.close();
  await host?.close();
  rmSync(out, { recursive: true, force: true });
}

const failed = results.filter((r) => !r.pass);
console.log(failed.length ? `\nSandbox test FAILED (${failed.length})` : `\nSandbox test passed (${results.length} checks)`);
process.exit(failed.length ? 1 : 0);
