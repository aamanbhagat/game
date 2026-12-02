import { getCollection, type CollectionEntry } from 'astro:content';
import { site, genres, type Genre } from '../site.config';

export type Game = CollectionEntry<'games'>;
export type Hub = CollectionEntry<'hubs'>;
export type EdCollection = CollectionEntry<'collections'>;

let cache: Game[] | undefined;

/** Published games, newest first. Drafts never appear in production builds. */
export async function allGames(): Promise<Game[]> {
  if (cache) return cache;
  const list = await getCollection('games', (g) => !g.data.draft || import.meta.env.DEV);
  list.sort((a, b) => +b.data.published - +a.data.published || a.data.title.localeCompare(b.data.title));
  cache = list;
  return list;
}

export async function gameMap(): Promise<Map<string, Game>> {
  return new Map((await allGames()).map((g) => [g.id, g]));
}

/** Genres that have earned a hub page (plan §3.2: a hub only at eight games). */
export async function liveHubs(): Promise<{ genre: Genre; label: string; hub?: Hub; games: Game[] }[]> {
  const games = await allGames();
  const hubs = await getCollection('hubs');
  const out = [];
  for (const g of Object.keys(genres) as Genre[]) {
    const list = games.filter((x) => x.data.genre === g);
    if (list.length >= site.hubMinGames) {
      const hub = hubs.find((h) => h.data.genre === g);
      out.push({ genre: g, label: genres[g].label, hub, games: orderForHub(list, hub) });
    }
  }
  return out;
}

/** Hand-picked order first (with reasons), then the rest by score then title. */
export function orderForHub(list: Game[], hub?: Hub): Game[] {
  const order = hub?.data.games.map((x) => x.slug) ?? [];
  return [...list].sort((a, b) => {
    const ia = order.indexOf(a.id), ib = order.indexOf(b.id);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 1e9 : ia) - (ib === -1 ? 1e9 : ib);
    return (scoreOf(b) ?? 0) - (scoreOf(a) ?? 0) || a.data.title.localeCompare(b.data.title);
  });
}

export async function liveCollections(): Promise<EdCollection[]> {
  const ids = new Set((await allGames()).map((g) => g.id));
  const list = await getCollection('collections', (c) => !c.data.draft);
  return list
    .filter((c) => c.data.games.filter((x) => ids.has(x.slug)).length >= site.collectionMinGames)
    .sort((a, b) => +b.data.published - +a.data.published);
}

/** The 30-point rubric divided by six, to one decimal (plan §6.4). */
export function scoreOf(g: Game): number | undefined {
  const s = g.data.review?.scores;
  if (!s) return undefined;
  const total = s.fun + s.originality + s.polish + s.depth + s.phone + s.clarity;
  return Math.round((total / 6) * 10) / 10;
}

export function rubricTotal(g: Game): number | undefined {
  const s = g.data.review?.scores;
  return s ? s.fun + s.originality + s.polish + s.depth + s.phone + s.clarity : undefined;
}

/** Today's pick: the hand-ordered list for today's date (UTC), else a stable daily rotation. */
export async function todaysPick(now = new Date()): Promise<Game | undefined> {
  const games = await allGames();
  if (!games.length) return undefined;
  const day = now.toISOString().slice(0, 10);
  const picks = await getCollection('picks');
  const exact = picks.find((p) => p.id === day && games.some((g) => g.id === p.data.slug));
  if (exact) return games.find((g) => g.id === exact.data.slug);
  const sorted = [...games].sort((a, b) => a.id.localeCompare(b.id));
  const n = Math.floor(Date.parse(day) / 86400000);
  return sorted[n % sorted.length];
}

export function hubUrl(genre: string) {
  return `/c/${genre}/`;
}
export function gameUrl(slug: string) {
  return `/games/${slug}/`;
}

export function fmtDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
export function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}
export function fmtSize(kb: number) {
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}
