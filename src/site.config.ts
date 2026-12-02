/**
 * Single source of truth for brand, domain and policy switches.
 * Decisions 1, 6 and 8 of the plan land here: change the name, domain and
 * editor in this file only.
 */
export const site = {
  name: 'Shortlist',
  /** Production origin of the portal, no trailing slash. */
  origin: 'https://shortlist.example',
  /** Registrable domain that game hosts live under: {slug}-play.{gameDomain} */
  gameDomain: 'shortlist.example',
  tagline: 'Free browser games, no ads before you play',
  /** Decision 8: the editor named on every review. Must be a real person before launch. */
  editor: { name: 'The Shortlist editor', url: '/about/' },
  organization: { name: 'Shortlist', legalName: '[Entity name, pending formation]' },
  contactEmail: 'hello@shortlist.example',
  /** Legal pages show a visible draft notice until counsel has signed them off (plan §8.5). */
  legalReviewed: false,
  /** A genre gets a hub page only once it has this many published games (plan §3.2, §6.2). */
  hubMinGames: 8,
  /** A collection is generated only with at least this many games. */
  collectionMinGames: 3,
  /** Desktop-only games are capped at this share of the catalogue (plan §4.3). */
  maxDesktopOnlyShare: 0.3,
  themeColor: { light: '#FAFAF7', dark: '#101216' },
} as const;

export type Genre = 'puzzle' | 'arcade' | 'strategy' | 'idle';
export const genres: Record<Genre, { label: string }> = {
  puzzle: { label: 'Puzzle' },
  arcade: { label: 'Arcade' },
  strategy: { label: 'Strategy' },
  idle: { label: 'Idle' },
};

/**
 * Deploy target. 'cloudflare' is production (plan §5.1). 'vercel' is a demo
 * build only: games are served from /play/{slug}/ on the portal's own origin,
 * so the frame is sandboxed but not on a separate origin (see docs/vercel-demo.md).
 */
export const target: 'cloudflare' | 'vercel' =
  process.env.SL_TARGET === 'vercel' || process.env.VERCEL === '1' ? 'vercel' : 'cloudflare';

const localGames = () => import.meta.env?.DEV || process.env.SL_LOCAL_GAMES === '1';

/**
 * Where a game's build is served from. In production every game gets its own
 * origin under our registrable domain (plan §5.1). In development the local
 * game host serves {slug}-play.localhost:8787, which browsers resolve to
 * loopback, so each game still gets its own origin. The Vercel demo returns a
 * same-origin path, which the play script resolves against the page's origin.
 */
export function gameOrigin(slug: string): string {
  if (target === 'vercel') return `/play/${slug}`;
  return localGames() ? `http://${slug}-play.localhost:8787` : `https://${slug}-play.${site.gameDomain}`;
}

/** frame-src value for the portal's Content Security Policy. */
export function frameSrc(): string {
  if (target === 'vercel') return "'self'";
  return localGames() ? 'http://*.localhost:8787' : `https://*.${site.gameDomain}`;
}
