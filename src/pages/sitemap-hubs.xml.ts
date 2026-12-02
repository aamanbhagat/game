import { hubUrls, urlset } from '../lib/sitemap';
export const GET = async () => urlset(await hubUrls());
