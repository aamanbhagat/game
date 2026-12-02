#!/usr/bin/env node
/**
 * End-to-end check of the play flow on the built portal (plan Appendix A):
 * portal CSP applied, Play creates the frame, the game reports ready, mute,
 * hold-Esc hands focus back, exit shows "Play next", history row appears,
 * zero third-party requests and zero cookies.
 * Needs: `SL_LOCAL_GAMES=1 npm run build`, then `npx wrangler dev --port 4321` (serves dist/
 * with its real _headers and the beacon) and `npm run games:dev`.
 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const PORTAL = process.env.PORTAL ?? 'http://localhost:4321';
const slug = process.argv[2] ?? 'minefield';
const fails = [];
const check = (ok, msg) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${msg}`); if (!ok) fails.push(msg); };

const browser = await chromium.launch();
for (const [name, opts] of [
  ['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ['desktop', { viewport: { width: 1366, height: 900 } }],
]) {
  console.log(`\n# ${name}`);
  const ctx = await browser.newContext({ ...opts, timezoneId: 'America/New_York' });
  const page = await ctx.newPage();
  const errors = [], foreign = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (!(u.origin === PORTAL || u.origin === `http://${slug}-play.localhost:8787`)) foreign.push(r.url());
  });
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(`${e.violatedDirective} ${e.blockedURI}`));
  });

  await page.goto(`${PORTAL}/games/${slug}/`, { waitUntil: 'networkidle' });
  check((await page.locator('iframe').count()) === 0, 'no game frame before Play');
  const t0 = Date.now();
  await page.click('[data-act="play"]');
  await page.waitForSelector('[data-player][data-state="playing"]:not([data-loading])', { timeout: 5000 });
  check(true, `game ready in ${Date.now() - t0} ms`);
  const sandbox = await page.getAttribute('iframe', 'sandbox');
  check(sandbox === 'allow-scripts allow-same-origin allow-pointer-lock allow-orientation-lock', `sandbox="${sandbox}"`);
  await page.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/e2e-${name}-playing.png` });

  await page.click('[data-act="mute"]');
  check((await page.getAttribute('[data-act="mute"]', 'aria-pressed')) === 'true', 'mute toggles');
  const muted = await page.frameLocator('iframe').locator('body').evaluate(() => window.SL?.muted);
  check(muted === true, 'shim reports muted inside the game');

  await page.frameLocator('iframe').locator('body').click({ position: { x: 5, y: 5 } }).catch(() => {});
  await page.keyboard.down('Escape');
  await page.waitForTimeout(1200);
  await page.keyboard.up('Escape');
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('data-act'));
  check(focused === 'exit', 'holding Esc hands focus to the Exit control');
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-player][data-state="idle"]');
  check((await page.locator('iframe').count()) === 0, 'exit removes the frame');
  check(await page.isVisible('#next'), '"Play next" shown after exit');

  await page.goto(`${PORTAL}/`, { waitUntil: 'networkidle' });
  check(await page.isVisible('#recent'), 'recently played row appears on home');
  await page.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/e2e-${name}-home.png`, fullPage: true });

  const cookies = await ctx.cookies();
  check(cookies.length === 0, `no cookies (${cookies.length})`);
  check(foreign.length === 0, `no third-party requests ${foreign.join(' ')}`);
  const csps = await page.evaluate(() => window.__csp);
  check(csps.length === 0, `no CSP violations on the portal ${csps.join(', ')}`);
  const h = await (await fetch(`${PORTAL}/`)).headers.get('content-security-policy');
  check(!!h && h.includes("style-src 'self'"), 'portal CSP header is served');
  const errs = errors.filter((e) => !/Blocked autofocusing/.test(e));
  check(errs.length === 0, `no console errors ${errs.join(' | ')}`);
  await ctx.close();
}
await browser.close();
process.exit(fails.length ? 1 : 0);
