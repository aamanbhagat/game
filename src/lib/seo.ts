import { site } from '../site.config';
import { media } from './frame';
import { scoreOf, isoDate, type Game } from './catalog';

export const abs = (path: string) => new URL(path, site.origin).href;

export const orgNode = {
  '@type': 'Organization',
  '@id': abs('/#org'),
  name: site.organization.name,
  url: abs('/'),
  logo: abs('/icon-512.png'),
};

export function breadcrumbLd(items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.href) })),
  };
}

export function itemListLd(urls: string[]) {
  return {
    '@type': 'ItemList',
    itemListElement: urls.map((u, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(u) })),
  };
}

/** VideoGame co-typed with WebApplication, as Google requires for the Software App result (plan §6.4). */
export function gameLd(g: Game, takeText: string) {
  const d = g.data;
  const url = abs(`/games/${g.id}/`);
  const node: Record<string, unknown> = {
    '@type': ['VideoGame', 'WebApplication'],
    '@id': url + '#game',
    name: d.title,
    url,
    description: d.description,
    image: abs(media.poster(g.id)),
    screenshot: d.screenshots.map((s) => abs(s.src)),
    genre: d.genre,
    gamePlatform: d.devices === 'all' ? ['Web browser', 'Mobile web browser'] : ['Web browser'],
    operatingSystem: 'Any (web browser)',
    applicationCategory: 'GameApplication',
    playMode: d.players.startsWith('1') && !/[2-9]/.test(d.players) ? 'SinglePlayer' : 'MultiPlayer',
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: Math.max(1, ...(d.players.match(/\d+/g) ?? ['1']).map(Number)) },
    author: { '@type': d.origin === 'original' ? 'Organization' : 'Person', name: d.developer.name, ...(d.developer.url ? { url: d.developer.url } : {}) },
    publisher: { '@id': orgNode['@id'] },
    datePublished: isoDate(d.published),
    dateModified: isoDate(d.updated),
    inLanguage: 'en',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  };
  const s = scoreOf(g);
  if (d.review && s !== undefined) {
    node.review = {
      '@type': 'Review',
      author: { '@type': 'Person', name: d.review.editor ?? site.editor.name },
      publisher: { '@id': orgNode['@id'] },
      datePublished: isoDate(d.review.date),
      reviewBody: takeText,
      reviewRating: { '@type': 'Rating', ratingValue: s, bestRating: 5, worstRating: 1 },
    };
  }
  return node;
}

export function graph(...nodes: object[]) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

/** Plain text of a Markdown body, for reviewBody. */
export function plain(md: string | undefined) {
  return (md ?? '')
    .replace(/^#+\s.*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
