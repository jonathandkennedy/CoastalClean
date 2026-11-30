// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://coastal-cleanouts.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      serialize(item) {
        const u = item.url;
        if (u === 'https://coastal-cleanouts.com/' || u === 'https://coastal-cleanouts.com') item.priority = 1.0;
        else if (u.includes('thousand-oaks') || u.endsWith('/book')) item.priority = 0.9;
        else if (u.includes('gutter-cleaning')) item.priority = 0.8;
        else item.priority = 0.6;
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  image: { responsiveStyles: false },
});
