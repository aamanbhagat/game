// @ts-check
import { defineConfig } from 'astro/config';

// Static output only (plan §5.1): every indexable page is generated at build.
export default defineConfig({
  site: 'https://shortlist.example',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    // One external stylesheet; nothing inline, so the portal CSP can be style-src 'self'.
    inlineStylesheets: 'never',
    assets: '_astro',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  devToolbar: { enabled: false },
  prefetch: false,
  compressHTML: true,
});
