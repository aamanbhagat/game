# Game host and intake

Every game is served from its own origin, `https://{slug}-play.{domain}/`, by
one Cloudflare Worker (`workers/game-host`) that reads from one R2 bucket. The
portal frames that origin and talks to it over the protocol in
[`protocol.md`](protocol.md).

## R2 key layout

```
{slug}/index.html          entry page: the build's index.html with <base href="/v{n}/">
                           and <script src="/__sl/shim.js"> inserted first in <head>.
                           Served at / with Cache-Control: no-cache.
{slug}/v{n}/…              the build, unchanged apart from removed SDK loaders.
                           Served at /v{n}/… with max-age=1 year, immutable.
{slug}/v{n}/….br           brotli siblings made by intake (text and wasm ≥ 1 KB). Sent with
                           Content-Encoding: br and Vary: Accept-Encoding when the browser accepts br.
{slug}/manifest.json       intake manifest (sizes, hashes, measurements). Not served.
```

The entry page URL never changes, so saves (localStorage and IndexedDB, keyed by
origin) survive new versions. A new build gets a new `v{n}` folder; the
entry page switches to it when it is uploaded, and it is uploaded last.

Files a build ships already compressed (Unity's `*.br` / `*.gz`) are served as
they are, with the matching `Content-Encoding` and the inner file's type.

## What the Worker does

`workers/game-host/src/handler.ts` holds all of it; `index.ts` adds R2 and the
Cache API, and `tools/dev-game-host.mjs` runs the same file in Node.

- Maps `{slug}-play.{GAME_DOMAIN}` to `{slug}/` in R2. Any other host or path is 404.
- Redirects top-level visits (`Sec-Fetch-Dest: document`) with 302 to
  `{PORTAL_URL}/games/{slug}/`. Frames (`Sec-Fetch-Dest: iframe`) are served.
- Answers versioned assets from the Cache API before reading R2.
- Sets `Content-Type` by extension (`application/wasm` included); strips `Set-Cookie`;
  sends `X-Robots-Tag: noindex`, `Permissions-Policy: unload=()`, `nosniff` and
  `Cross-Origin-Resource-Policy: same-origin` on everything, and the game CSP
  (with `frame-ancestors` = `PORTAL_ORIGINS`) on HTML.
- Serves `/__sl/shim.js` from the bundled shim with `__SL_PORTAL_ORIGINS__`
  replaced by `PORTAL_ORIGINS` as a JSON array, `max-age=300`.
- Supports `ETag`/`If-None-Match` and byte ranges (Safari needs 206 for media).

Not supported: cross-origin isolation (COOP/COEP). Godot 4 and Unity builds must
be exported single-threaded.

## Deploying the Worker

1. Create the bucket: `npx wrangler r2 bucket create shortlist-games`.
2. Edit `workers/game-host/wrangler.jsonc`: the route pattern and `zone_name`
   (`*-play.{domain}/*`), and `PORTAL_ORIGINS`, `PORTAL_URL`, `GAME_DOMAIN`.
3. DNS: one proxied (orange-cloud) wildcard record, `*.{domain}`, pointing
   anywhere (e.g. `AAAA 100::`). The route then catches every game host.
   Wildcard hosts are covered by Cloudflare's Universal SSL for one level
   (`*.{domain}`), which is why the slug is joined with a hyphen, not a dot.
4. `cd workers/game-host && npx wrangler deploy` (runs `tools/build-shim.mjs` first).

The portal is a separate Worker: `npx wrangler deploy` at the repository root
(`wrangler.jsonc`: static assets from `./dist`, `/api/*` to
`workers/portal/src/index.ts`, Analytics Engine dataset `shortlist_beacon`).

## Intake

```
node tools/intake.mjs <buildDir> --slug <slug> [--version N] [--exception] [--no-media]
                      [--refresh-media] [--upload --bucket shortlist-games]
                      [--allow-host HOST]... [--force]
```

1. **Validate**: file types against an allow-list (web, wasm, Unity `.data`/`.unityweb`,
   Godot `.pck`, images, audio, video, fonts, models), names, sizes. Hidden files are skipped.
2. **Scan** text files (and `.br`/`.gz` contents) for URLs to other hosts,
   protocol-relative URLs, CDN libraries (listed so you can bundle them),
   other portals' SDKs, `document.cookie` writes, `eval` (warning), service
   workers and cross-origin isolation (warnings). URLs in comments are warnings;
   XML namespaces are ignored. `--allow-host` downgrades a reviewed host to a warning.
   `<script src>` tags that load another portal's SDK are removed from HTML.
   Any blocking issue stops intake before anything is written.
3. **Size gate**: 10 MB compressed in total (15 MB with `--exception`), 4 MB
   before the first frame (measured in step 6), 25 MB per file.
4. **Version**: next `v{n}`, except that a build with the same content hash as
   the latest version reuses it, so re-running intake is idempotent. An
   existing version with different content is refused (assets are immutable);
   `--force` only for versions never uploaded.
5. **Write** `.games-out/{slug}/` (mirrors the R2 keys) with brotli siblings
   and the manifest.
6. **Media and measurement** (unless `--no-media`): loads the game through the
   dev game host inside a harness frame (same attributes as the portal), records
   time to `ready` and the compressed bytes requested before it (`downloadKB`),
   and writes `public/media/{slug}/poster.avif` (800×500, ≤ 50 KB),
   `poster-400.avif` (400×250, ≤ 20 KB), `og.jpg` (1200×750), `shot-1.avif`
   and `shot-2.avif` (1280×800; the second after a click and a key press in the centre).
   If `assets-src/covers/{slug}.jpg` exists, the posters (≤ 38 KB) and `og.jpg` are
   made from that cover art instead of the screenshot, keeping the whole picture
   with a blurred fill above and below. `npm run media:covers [slug…]` redoes just
   those files without loading the game.
7. **Scaffold** `src/content/games/{slug}.md` with TODO placeholders and `draft: true`
   if it does not exist. An existing page file is never edited; intake prints a
   note when its `buildVersion` or `downloadKB` differs from this build.
8. **Upload** (`--upload`): every file of the version, then the manifest, then
   the entry page, with `wrangler r2 object put --remote`. With `--local-r2` it
   writes the local state that `wrangler dev` in `workers/game-host` reads, for
   testing the real Worker: `npx wrangler dev --host {slug}-play.{domain}
   --local-upstream {slug}-play.{domain} --var PORTAL_ORIGINS:http://localhost:4399`.

`node tools/ingest-all.mjs [--no-media]` runs intake for every `games-src/*/`.

## Commands

| Command | What it does |
|---|---|
| `npm run shim:build` | Bundle `shim/src/shim.js` + web-vitals into `shim/dist/shim.js` (budget 8 KB gzip) |
| `npm run games:dev` | Game host on `http://{slug}-play.localhost:8787/` over `.games-out/`; `?direct=1` opens a game top-level (dev only) |
| `npm run intake -- <dir> --slug <slug>` | Intake one build |
| `node tools/ingest-all.mjs` | Intake every `games-src/*/` |
| `npm run test:smoke` | Every game in `.games-out/`: `ready` within 5 s (warn > 3 s), no console errors, no requests off its origin |
| `npm run test:sandbox` | Hostile build: portal storage, top navigation, popups, third-party hosts, cookies |
| `node tools/fetch-speed.mjs` | 28-day p75 field data from Analytics Engine into `src/data/speed.json` (needs `CF_ACCOUNT_ID`, `CF_API_TOKEN`) |

Dev portal origins (frame-ancestors and the shim's allow-list) are
`http://localhost:4321`, `http://127.0.0.1:4321` and `http://localhost:4399`
(the test harness); override with `SL_PORTAL_ORIGINS`.

## Residual risks

- **A frame can navigate itself.** The sandbox stops top navigation and popups,
  and CSP stops subresources, but nothing stops a game from setting
  `location.href` to another site inside its own frame (CSP has no working
  navigation directive). That leaks at most the fact of a visit, without
  portal data; intake rejects builds that refer to external hosts, and the
  frame is torn down on exit.
- **WebRTC** is not covered by CSP; a hostile build could reach a STUN/TURN
  server. Intake's URL scan is the only control.
- **Same-site cookies.** Game hosts share the registrable domain with the
  portal. The shim disables `document.cookie` and the Cookie Store API, and the
  portal sets and reads no cookies, but a determined build could still write a
  `Domain={domain}` cookie from code that runs before the shim or from a
  worker. Such a cookie would be sent to the portal (ignored there) and could
  bloat request headers. Moving games to a separate registrable domain removes
  this risk entirely.
- Static scanning is heuristic: obfuscated URLs pass it; CSP and the sandbox
  are what actually block them.
