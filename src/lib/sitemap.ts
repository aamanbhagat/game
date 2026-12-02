import { allGames, liveHubs, liveCollections, isoDate, hubUrl } from './catalog';
import { abs } from './seo';
import { media } from './frame';

type Url = { loc: string; lastmod?: string; images?: string[] };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function urlset(urls: Url[]) {
  const body = urls
    .map((u) => `<url><loc>${esc(abs(u.loc))}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${(u.images ?? []).map((i) => `<image:image><image:loc>${esc(abs(i))}</image:loc></image:image>`).join('')}</url>`)
    .join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${body}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}

const max = (ds: Date[]) => isoDate(new Date(Math.max(...ds.map(Number))));

/** lastmod comes from content dates, so it changes only on real edits (plan §6.5). */
export async function gameUrls(): Promise<Url[]> {
  return (await allGames()).map((g) => ({
    loc: `/games/${g.id}/`,
    lastmod: max([g.data.updated, g.data.published, ...(g.data.review ? [g.data.review.date] : [])]),
    images: [media.poster(g.id), ...g.data.screenshots.map((s) => s.src)],
  }));
}
export async function hubUrls(): Promise<Url[]> {
  const games = await allGames();
  const latest = games.length ? max(games.map((g) => g.data.updated)) : undefined;
  return [
    { loc: '/', lastmod: isoDate(new Date()) },
    { loc: '/games/', lastmod: latest },
    { loc: '/new/', lastmod: latest },
    ...(await liveHubs()).map((h) => ({ loc: hubUrl(h.genre), lastmod: max([h.hub?.data.updated ?? new Date(0), ...h.games.map((g) => g.data.published)]) })),
  ];
}
export async function editorialUrls(): Promise<Url[]> {
  const cols = await liveCollections();
  const fixed = '2026-12-02';
  return [
    ...(cols.length ? [{ loc: '/collections/', lastmod: max(cols.map((c) => c.data.updated)) }] : []),
    ...cols.map((c) => ({ loc: `/collections/${c.id}/`, lastmod: isoDate(c.data.updated) })),
    ...['/about/', '/about/curation/', '/about/speed/', '/submit/'].map((loc) => ({ loc, lastmod: fixed })),
    ...['privacy', 'storage', 'terms', 'copyright', 'accessibility'].map((p) => ({ loc: `/legal/${p}/`, lastmod: fixed })),
  ];
}
