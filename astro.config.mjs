// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { SITE, entries } from './scripts/lib.mjs';
import recalls from './data/recalls.json' with { type: 'json' };

// Sitemap <lastmod> = the article's `updated` date, the same one shown on the page. /recalls/ uses its last check date. Other index and static pages have none, so they get no lastmod.
const updated = new Map(entries().map((e) => [SITE + e.url, e.data.updated]));
updated.set(`${SITE}/recalls/`, recalls.checked);

// Fully static build. Deployed as Cloudflare Workers static assets (see wrangler.jsonc).
export default defineConfig({
  site: 'https://kitchenwatcher.com',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/search/') && !page.includes('/subscribe/'),
      serialize: (item) => ({ ...item, lastmod: updated.get(item.url) }),
    }),
  ],
});
