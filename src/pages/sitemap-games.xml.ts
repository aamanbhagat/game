import { gameUrls, urlset } from '../lib/sitemap';
export const GET = async () => urlset(await gameUrls());
