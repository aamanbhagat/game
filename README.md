# Shortlist

A small, hand-picked browser-games portal: fast static pages, no ads, no cookies, and every game in a sandboxed frame on its own origin. Built from the Phase 1 plan (option B, "Shortlist, narrow first").

"Shortlist" and `shortlist.example` are placeholders. The brand, domain and editor name live in one file: [`src/site.config.ts`](src/site.config.ts). The domain also appears in `astro.config.mjs`, `wrangler.jsonc` and `workers/game-host/wrangler.jsonc`.

## How it fits together

| Part | Where | What it does |
|---|---|---|
| Portal | `src/` (Astro, static output) | Home, game, hub, collection, A–Z, new, about, curation, speed, submit and legal pages; JSON-LD; sitemaps; robots.txt; llms.txt; manifest |
| Content | `src/content/` | One Markdown file per game, hub and collection, validated by `src/content.config.ts` |
| Today's pick | `src/data/picks.json` | Hand-ordered list by date. CI rebuilds daily at 00:07 UTC |
| Game builds | `games-src/{slug}/` | Our own games: 11 rebuilt from the old site in `legacy/` (kept only for reference), Trick Floor (a trap platformer with endless generated levels), Emberfox (a 3D endless runner), Mesa Dash (a jump-and-duck runner with Dusty the dinosaur), Ludo (2–4 players, with computer opponents), Tilt Four (drop or tilt, first to four), daily puzzles Foldline, Firebreak and Shadow Lamp, Updraft (a pixel platformer with endless run and climb levels), Pinchquake (a 3D voxel smash game, bundled from `game-dev/pinchquake/`), Seesaw Bomb (two players, one button each), Teacup Waiter (tilt the phone to balance a stack), Past Selves (a puzzle platformer where earlier runs replay), Rootwork (an idle root-digging game), Hedge Rush (a maze chase with Bramble the hedgehog and a new generated maze every level), Deep Salvage (a 3D wreck-diving game), Orbital Salvagers (a zero-gravity towing puzzle), Rally Sprint (a 3D arcade rally game), Skyline Transit (an isometric city builder about commutes), Wildfire Command (real-time firefighting strategy) and Shadow Protocol (a top-down stealth game), all bundled from `game-dev/`, and Chess (with Stockfish) |
| Emberfox source | `game-dev/emberfox/` | The 3D runner's source. `npm run games:build` bundles it with three.js into `games-src/emberfox/game.js`; the same command builds Chess from `game-dev/chess/` (committed, so the game folder is always complete) |
| Shim | `shim/src/shim.js` | Inserted into every game: ready/exit/mute/pause/vitals over `postMessage` ([protocol](docs/protocol.md)) |
| Game host | `workers/game-host/` | Worker serving `{slug}-play.{domain}` from R2 with the game CSP ([operator doc](docs/game-host.md)) |
| Portal Worker | `workers/portal/`, `wrangler.jsonc` | Static assets plus `POST /api/b`, the first-party beacon (Workers Analytics Engine) |
| Tools | `tools/` | Intake, local game host, CSP header generation, budgets, smoke and sandbox tests |

## Run it locally

```bash
npm ci
```

```bash
npm run shim:build
```

```bash
npm run games:ingest
```

```bash
npm run games:dev
```

Then, in a second terminal:

```bash
npm run dev
```

The portal is at http://localhost:4321. To serve the built site with its real headers and the beacon instead, run `SL_LOCAL_GAMES=1 npm run build` and then `npx wrangler dev --port 4321`. In dev, each game is served from `http://{slug}-play.localhost:8787`, so every game still gets its own origin.

## Vercel demo

For a quick demo before Cloudflare is set up, the repository also deploys to Vercel as is: `vercel.json` runs `npm run build:vercel`, which serves the games from `/play/{slug}/` on the same origin. It is not production; see [docs/vercel-demo.md](docs/vercel-demo.md) for the steps and the differences.

## Adding a game

1. A signed licence or a checked open-source licence first (plan §4.3, §8.4). Nothing goes on the host before that.
2. `node tools/intake.mjs path/to/build --slug my-game` checks file types, sizes, external hosts, cookie writes and other portals' SDKs. Then it inserts the shim, precompresses, writes `.games-out/my-game/` and generates the poster, OG image and screenshots in `public/media/my-game/`.
3. Fill in `src/content/games/my-game.md`: facts, controls, accessibility, three similar games, and the editor's take (80–150 words, written after playing) with the six rubric scores. The build refuses a licensed game without a review.
4. `node tools/intake.mjs path/to/build --slug my-game --upload --bucket <bucket>` uploads to R2, with the entry page last.

A genre gets its hub page automatically once it has 8 published games (`hubMinGames`), and only if `src/content/hubs/{genre}.md` exists.

## Checks

| Command | Gate |
|---|---|
| `npm run check` | Types and content schema |
| `npm run build` | Also writes `dist/_headers` with the portal CSP (inline scripts hashed) and fails on inline styles or third-party resources |
| `npm run budgets` | Page weight per page type (plan §5.3) |
| `npx lhci autorun` | Lighthouse mobile, median of 5: performance, accessibility and SEO ≥ 95, CLS < 0.05, TBT ≤ 200 ms |
| `npm run test:smoke` | Every game loads in the sandboxed frame with no errors and is ready within 5 s |
| `npm run test:sandbox` | A hostile build cannot read portal storage, navigate the top window, open popups, reach third parties or set cookies |
| `npm run test:levels` | A bot plays Trick Floor levels 1–200 with the real physics; every level must be beatable |
| `npm run test:runner` | A bot plays Emberfox for two 5-minute runs with the real rules; the trail must always be passable |
| `npm run test:chess` | Every chess level returns a legal move in time, and Impossible (full Stockfish) checkmates a random mover |
| `npm run test:dash` | A bot plays each Mesa Dash mode for 2 minutes; every mode must be survivable |
| `npm run test:maze` | Checks the Hedge Rush maze for levels 1–300 in every mode (mirrored, connected, no dead ends, no 2×2 open areas, a side tunnel, every berry reachable), then a bot plays each mode for 10 minutes; no errors or soft locks, and Easy must be clearable |
| `npm run test:ludo` | Ludo rule checks, 1,200 computer-only games across 2–4 players and both modes (all must finish legally), and computer strength (Hard and Normal must clearly beat Easy) |
| `npm run test:foldline` | Foldline: 365 dailies and 1,500 practice puzzles must each be solvable, with par equal to the true fewest folds; a daily is then solved through the page |
| `npm run test:firebreak` | Firebreak: 365 dailies and 1,500 practice puzzles must each be solvable with every house saved, and par is checked against an independent search; a daily is solved through the page |
| `npm run test:shadow-lamp` | Shadow Lamp: every puzzle is built from a solution, par is an exact search, and the page solves a daily in par |
| `npm run test:tilt-four` | Tilt Four: rule tests, 2,000 games checked against an independent rules engine, Hard must beat Easy, and computer moves must stay fast |
| `npm run test:updraft` | Updraft: a bot clears levels 1–100 in every mode with the real physics, plus respawn and determinism checks |
| `npm run test:pinchquake` | Pinchquake: same seed gives the same town, streaming stays bounded over kilometres, a bot plays a full Rampage run (growth, defenders, shop) and Calm never spawns defenders |
| `npm run test:seesaw-bomb` | Seesaw Bomb: long physics runs stay stable, both players can press at once (keys and multi-touch), every round ends and scores add up, and the computer wins some and loses some |
| `npm run test:teacup-waiter` | Teacup Waiter: physics stays stable, a balancing bot survives minutes in Classic, toppling ends the run, and tilt (with the iOS permission flow) and the touch/keys fallback both work |
| `npm run test:past-selves` | Past Selves: every one of the 32 levels is won by its stored solution with exactly par selves, replays are deterministic, and the in-game rewind flow works |
| `npm run test:rootwork` | Rootwork: offline progress matches online play, the 12-hour cap holds, saves round-trip, 30 simulated days stay finite, and dropping seeds speeds a run up |
| `npm run test:deep-salvage` | Deep Salvage: the same seed gives the same sites, a scripted diver banks treasure, running out of air loses the haul, eels, jellyfish and Old Lantern only attack when they should, Calm Dive has no hostile creatures, and memory stays bounded across dives |
| `npm run test:orbital-salvagers` | Orbital Salvagers: all 24 contracts are won by scripted solutions through the real physics, free flight conserves momentum and energy, a tether never adds energy, and 40 generated Salvage Run rounds are solvable |
| `npm run test:rally-sprint` | Rally Sprint: stages are deterministic, a driving bot finishes all 5 classic stages with every car and 14 seeded stages in all 5 weathers near par, 16 runs of random driving stay finite and inside the barriers, and ghosts replay to the exact finish time |
| `npm run test:skyline-transit` | Skyline Transit: the same seed gives the same city, a scripted builder reaches 15,000 people without debt, a new rail line takes cars off the linking roads and cuts the average commute, all 4 scenarios are won by scripted plans, and saves reload identically |
| `npm run test:wildfire-command` | Wildfire Command: all 13 campaign missions are lost by doing nothing and won by a scripted commander, as are seeded Fire Season days; dozer breaks and hand lines stop the fire, wind and rain change the spread, and effect pools stay bounded |
| `npm run test:shadow-protocol` | Shadow Protocol: every mission is finished without an alarm by a scripted route, vision cones, cameras, lasers, noise and knocked-out guards raise the alarm only when they should, and generated Infiltration levels are connected with walkable patrols |
| `npm run test:e2e [slug]` | Full play flow on phone and desktop against `wrangler dev` (real headers): Play, ready, mute, hold-Esc, exit, Play next, Recently played, no cookies, no third parties, no CSP violations. Build with `SL_LOCAL_GAMES=1` first |

CI runs all of these on every push except `test:e2e`, which needs `wrangler dev` running. The `deploy` job (main only) needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets.

## Still to do by a person

These come from the plan and cannot be done in code: choose the name and domain; form the entity; get the lawyer's sign-off on licences, privacy and storage (then set `legalReviewed: true`); name the editor; run the developer outreach and supply test; register the DMCA agent and email provider (placeholders in the legal pages); score the calibration games for `/about/curation/`.
