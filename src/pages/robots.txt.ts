import { abs } from '../lib/seo';

// Decision 6: search-related AI crawlers allowed, training-only crawlers blocked.
const trainingOnly = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider', 'meta-externalagent', 'cohere-training-data-crawler', 'Diffbot'];

export const GET = () =>
  new Response(
    [
      ...trainingOnly.flatMap((ua) => [`User-agent: ${ua}`, 'Disallow: /', '']),
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${abs('/sitemap-index.xml')}`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
