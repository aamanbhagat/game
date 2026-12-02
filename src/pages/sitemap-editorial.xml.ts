import { editorialUrls, urlset } from '../lib/sitemap';
export const GET = async () => urlset(await editorialUrls());
