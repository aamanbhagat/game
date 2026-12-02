#!/usr/bin/env node
/**
 * Pulls 28-day field data from the beacon's Analytics Engine dataset and
 * writes src/data/speed.json for the portal's public speed page.
 *
 *   CF_ACCOUNT_ID=… CF_API_TOKEN=… node tools/fetch-speed.mjs [--dataset shortlist_beacon]
 *
 * Without credentials it prints a message and exits 0, leaving the file as is.
 *
 * Data point layout (workers/portal/src/beacon.ts):
 *   blob1 event, blob2 pageType, blob3 slug, blob4 metric, blob5 rating,
 *   blob6 country, blob7 browser; double1 value, double2 playsThisVisit,
 *   double3 returned7d; index1 event. Rows are sampled, so counts and
 *   percentiles are weighted by _sample_interval.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/data/speed.json');
const WINDOW_DAYS = 28;
const PAGE_TYPES = ['home', 'hub', 'game', 'collection', 'other'];
const METRICS = ['LCP', 'INP', 'CLS'];
export const EMPTY = { generated: null, windowDays: WINDOW_DAYS, sessions: 0, byPageType: {}, inGame: {} };

export function ensureSpeedFile() {
  if (!existsSync(OUT)) {
    mkdirSync(dirname(OUT), { recursive: true });
    writeFileSync(OUT, JSON.stringify(EMPTY, null, 2) + '\n');
  }
}

async function sql(account, token, query) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/analytics_engine/sql`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'text/plain' },
    body: query,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Analytics Engine SQL API ${res.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text).data || [];
}

const round = (metric, v) => (metric === 'CLS' ? Math.round(v * 1000) / 1000 : Math.round(v));

async function main() {
  const { values } = parseArgs({ options: { dataset: { type: 'string', default: 'shortlist_beacon' } } });
  ensureSpeedFile();
  const account = process.env.CF_ACCOUNT_ID;
  const token = process.env.CF_API_TOKEN;
  if (!account || !token) {
    console.log('CF_ACCOUNT_ID and CF_API_TOKEN are not set; src/data/speed.json left unchanged.');
    return;
  }
  const ds = values.dataset;
  if (!/^[A-Za-z0-9_]+$/.test(ds)) throw new Error('bad dataset name');
  const since = `timestamp > NOW() - INTERVAL '${WINDOW_DAYS}' DAY`;
  const metricList = METRICS.map((m) => `'${m}'`).join(',');
  const p75 = 'quantileExactWeighted(0.75)(double1, _sample_interval)';

  const [byPage, byBrowser, inGame, counts] = await Promise.all([
    sql(account, token, `SELECT blob2 AS pageType, blob4 AS metric, ${p75} AS p75, SUM(_sample_interval) AS n
      FROM ${ds} WHERE ${since} AND blob1 = 'vital' AND blob4 IN (${metricList})
      GROUP BY pageType, metric FORMAT JSON`),
    sql(account, token, `SELECT blob7 AS browser, blob4 AS metric, ${p75} AS p75, SUM(_sample_interval) AS n
      FROM ${ds} WHERE ${since} AND blob1 = 'vital' AND blob4 IN (${metricList})
      GROUP BY browser, metric FORMAT JSON`),
    sql(account, token, `SELECT blob4 AS metric, ${p75} AS p75, SUM(_sample_interval) AS n
      FROM ${ds} WHERE ${since} AND blob1 = 'game_vital' AND blob4 IN ('INP','CLS')
      GROUP BY metric FORMAT JSON`),
    sql(account, token, `SELECT blob1 AS event, blob2 AS pageType, SUM(_sample_interval) AS n
      FROM ${ds} WHERE ${since} AND blob1 IN ('view','play_start')
      GROUP BY event, pageType FORMAT JSON`),
  ]);

  const out = { generated: new Date().toISOString(), windowDays: WINDOW_DAYS, sessions: 0, byPageType: {}, byBrowser: {}, inGame: {} };
  // Unknown page types (e.g. "about") are pooled into "other" by sample count.
  const pooled = {};
  for (const r of byPage) {
    const pt = PAGE_TYPES.includes(r.pageType) ? r.pageType : 'other';
    const n = Number(r.n);
    const cur = pooled[pt]?.[r.metric];
    (pooled[pt] ||= {})[r.metric] = cur
      ? { p75: (cur.p75 * cur.n + Number(r.p75) * n) / (cur.n + n), n: cur.n + n } // approximation when pooling
      : { p75: Number(r.p75), n };
  }
  for (const [pt, ms] of Object.entries(pooled)) {
    out.byPageType[pt] = Object.fromEntries(Object.entries(ms).map(([m, v]) => [m, { p75: round(m, v.p75), n: Math.round(v.n) }]));
  }
  for (const r of byBrowser) {
    (out.byBrowser[r.browser] ||= {})[r.metric] = { p75: round(r.metric, Number(r.p75)), n: Math.round(Number(r.n)) };
  }
  for (const r of inGame) out.inGame[r.metric] = { p75: round(r.metric, Number(r.p75)), n: Math.round(Number(r.n)) };
  let views = 0;
  let gameViews = 0;
  let plays = 0;
  for (const r of counts) {
    const n = Number(r.n);
    if (r.event === 'view') {
      views += n;
      if (r.pageType === 'game') gameViews += n;
    } else plays += n;
  }
  // No identifiers are collected, so "sessions" counts page views.
  out.sessions = Math.round(views);
  if (gameViews > 0) out.playRate = Math.round((plays / gameViews) * 1000) / 1000;
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log(`Wrote src/data/speed.json: ${out.sessions} page views, ${Object.keys(out.byPageType).length} page types, play rate ${out.playRate ?? 'n/a'}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => {
    console.error(e.message || e);
    process.exit(1);
  });
}
