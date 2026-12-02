/**
 * The game iframe's permissions (plan §5.2). Shared by the play facade and by
 * the sandbox test harness so both use exactly the same attributes.
 */
export const SANDBOX_BASE = ['allow-scripts', 'allow-same-origin', 'allow-pointer-lock', 'allow-orientation-lock'];
export const ALLOW = 'fullscreen; autoplay; gamepad; accelerometer; gyroscope; screen-wake-lock';
export const REFERRER_POLICY = 'origin';
export const PROTOCOL_VERSION = 1;

export function sandboxFor(extra: readonly string[] = []): string {
  return [...SANDBOX_BASE, ...extra].join(' ');
}

/** Media files the intake command produces for each game, served by the portal. */
export const media = {
  poster: (slug: string) => `/media/${slug}/poster.avif`, // 800×500
  posterSmall: (slug: string) => `/media/${slug}/poster-400.avif`, // 400×250
  og: (slug: string) => `/media/${slug}/og.jpg`, // 1200×750
  shot: (slug: string, n: number) => `/media/${slug}/shot-${n}.avif`, // 1280×800
};
