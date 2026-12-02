import { site } from '../site.config';
export const GET = () =>
  new Response(
    JSON.stringify({
      name: site.name,
      short_name: site.name,
      description: 'Hand-picked browser games. No ads before you play.',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: site.themeColor.light,
      theme_color: site.themeColor.light,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
