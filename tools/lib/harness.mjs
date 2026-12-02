/**
 * A stand-in for the portal's play page, used by intake (media), smoke and
 * sandbox tests. Serves http://localhost:4399/?game=<game url> which embeds
 * the game with the exact iframe attributes from src/lib/frame.ts and
 * records protocol messages in window.__sl.messages (with the portal's origin
 * checks). window.__send(type, fields) posts portal → game messages.
 *
 * 4399 is in the dev game host's PORTAL_ORIGINS, so frame-ancestors and the
 * shim's allow-list accept it.
 */
import { createServer } from 'node:http';
import { frameAttrs } from './frame-attrs.mjs';

export const HARNESS_PORT = 4399;
export const HARNESS_ORIGIN = `http://localhost:${HARNESS_PORT}`;

function page(attrs, gameUrl, extra) {
  const cfg = JSON.stringify({
    game: gameUrl,
    sandbox: attrs.sandbox(extra),
    allow: attrs.allow,
    referrerPolicy: attrs.referrerPolicy,
    version: attrs.protocolVersion,
  }).replace(/</g, '\\u003c');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Shortlist harness</title>
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}iframe{border:0;display:block;width:100vw;height:100vh}</style>
</head><body><script>
(() => {
  const C = ${cfg};
  const origin = new URL(C.game).origin;
  const t0 = performance.now();
  window.__sl = { messages: [], other: [], origin };
  const f = document.createElement('iframe');
  f.setAttribute('sandbox', C.sandbox);
  f.setAttribute('allow', C.allow);
  f.setAttribute('referrerpolicy', C.referrerPolicy);
  f.title = 'Game';
  addEventListener('message', (e) => {
    if (e.source !== f.contentWindow || e.origin !== origin) { window.__sl.other.push({ origin: e.origin }); return; }
    const d = e.data;
    if (!d || d.sl !== C.version || typeof d.type !== 'string') return;
    window.__sl.messages.push({ ...d, at: Math.round(performance.now() - t0) });
  });
  window.__send = (type, fields) => f.contentWindow.postMessage({ sl: C.version, type, ...(fields || {}) }, origin);
  window.__frame = f;
  f.src = C.game;
  document.body.append(f);
})();
</script></body></html>`;
}

/** Starts the harness server (or reuses one already on the port). */
export async function startHarness({ port = HARNESS_PORT } = {}) {
  const attrs = await frameAttrs();
  const server = createServer((req, res) => {
    const u = new URL(req.url, `http://localhost:${port}`);
    if (u.pathname === '/__harness-health') {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('shortlist-harness');
      return;
    }
    if (u.pathname !== '/') {
      res.writeHead(404);
      res.end();
      return;
    }
    const game = u.searchParams.get('game') || '';
    const extra = (u.searchParams.get('extra') || '').split(',').filter(Boolean);
    if (!/^https?:\/\//.test(game)) {
      res.writeHead(400);
      res.end('?game= required');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(page(attrs, game, extra));
  });
  try {
    await new Promise((ok, fail) => {
      server.once('error', fail);
      server.listen(port, ok);
    });
  } catch (e) {
    if (e.code !== 'EADDRINUSE') throw e;
    const r = await fetch(`http://127.0.0.1:${port}/__harness-health`).then((r) => r.text()).catch(() => '');
    if (r !== 'shortlist-harness') throw new Error(`port ${port} is in use by something else`);
    return { url: (g, extra) => harnessUrl(port, g, extra), close: async () => {}, reused: true };
  }
  return { url: (g, extra) => harnessUrl(port, g, extra), close: () => new Promise((ok) => server.close(() => ok())) };
}

function harnessUrl(port, gameUrl, extra = []) {
  const q = new URLSearchParams({ game: gameUrl });
  if (extra.length) q.set('extra', extra.join(','));
  return `http://localhost:${port}/?${q}`;
}

/** Polls the harness page until a message of `type` arrives; returns it or null on timeout. */
export async function waitForMessage(page, type, timeout = 5000) {
  try {
    const h = await page.waitForFunction((t) => window.__sl && window.__sl.messages.find((m) => m.type === t), type, {
      timeout,
      polling: 25,
    });
    return await h.jsonValue();
  } catch {
    return null;
  }
}

export async function messages(page) {
  return page.evaluate(() => window.__sl.messages);
}
