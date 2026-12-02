import { hmOn, get, set, K } from './prefs';

export type PageType = 'home' | 'hub' | 'game' | 'collection' | 'other';
export interface Beacon {
  e: 'view' | 'play_tap' | 'play_start' | 'played_10s' | 'vital' | 'game_vital' | 'exit' | 'error';
  p?: PageType;
  g?: string;
  m?: string;
  v?: number;
  r?: string;
  n?: number;
  b?: 0 | 1;
}

declare const __SL_BEACON__: boolean;

export const pageType = (document.documentElement.dataset.page || 'other') as PageType;

/** First-party beacon: no identifier, nothing sent while the footer switch is off (plan §5.1). */
export function send(ev: Beacon) {
  if (!__SL_BEACON__ || !hmOn()) return;
  const body = JSON.stringify({ p: pageType, ...ev });
  try {
    navigator.sendBeacon('/api/b', new Blob([body], { type: 'application/json' }));
  } catch { /* ignore */ }
}

/**
 * Called once per play start. Keeps a per-tab play counter and the last-play
 * date, and returns only the two derived values the plan allows: plays this
 * visit, and whether the visitor came back after seven or more days.
 */
export function countPlay(): { n: number; b: 0 | 1 } {
  if (!hmOn()) return { n: 0, b: 0 };
  let n = 1;
  try {
    n = (Number(sessionStorage.getItem(K.plays)) || 0) + 1;
    sessionStorage.setItem(K.plays, String(n));
  } catch { /* ignore */ }
  const last = Number(get(K.last)) || 0;
  const now = Date.now();
  const b: 0 | 1 = n === 1 && last > 0 && now - last >= 7 * 864e5 ? 1 : 0;
  set(K.last, String(now));
  return { n, b };
}

/** Wait for prerender activation so prerendered pages are not counted as visits. */
export function whenActive(fn: () => void) {
  if ((document as Document & { prerendering?: boolean }).prerendering) {
    document.addEventListener('prerenderingchange', fn, { once: true });
  } else fn();
}
