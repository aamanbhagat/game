import { abs } from '../lib/seo';
export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['sitemap-games.xml', 'sitemap-hubs.xml', 'sitemap-editorial.xml']
      .map((s) => `<sitemap><loc>${abs('/' + s)}</loc></sitemap>`)
      .join('')}</sitemapindex>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
