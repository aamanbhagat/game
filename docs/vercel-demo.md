# Vercel demo build

A way to show the site on Vercel before the Cloudflare setup exists. It is a
demo, not production: production stays on Cloudflare (plan §5.1).

## Deploy

1. On vercel.com, choose **Add New → Project** and import this repository.
   Leave the settings as they are; `vercel.json` sets the install and build commands.
2. The repository's `main` branch does not have the portal yet. In the project's
   **Settings → Git**, set **Production Branch** to the branch with this code,
   then **Deployments → Redeploy** (or push any commit to that branch).

`npm run build:vercel` does the whole build: shim, game ingest (without the
headless media step), the Astro build with `SL_TARGET=vercel`, then
`tools/vercel-output.mjs`, which writes `.vercel/output/` in Vercel's Build
Output API format with the same headers as `dist/_headers`.

## How it differs from production

| | Production (Cloudflare) | Vercel demo |
|---|---|---|
| Where games are served | `{slug}-play.{domain}`, one origin per game | `/play/{slug}/` on the portal's own origin |
| Frame isolation | Sandboxed frame on another origin | Sandboxed frame, same origin as the portal |
| Beacon (`/api/b`) | Workers Analytics Engine | Off (no Worker) |
| Top-level visit to a game URL | Redirects to the game page | Shows the game on its own |
| Search engines | Indexed when built with `SL_ENV=production` | Always `noindex` |

Because the frame shares the portal's origin, a game could read the portal's
storage or reach the parent page. That is acceptable for our own games in a
demo, and it is why licensed third-party games must not be shown this way.
