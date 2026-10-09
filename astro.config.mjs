// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://prismrunning.com',
  // Emit privacy.html (not privacy/index.html) so both /privacy and the
  // old /privacy.html links keep working on GitHub Pages.
  build: { format: 'file', inlineStylesheets: 'always' },
  trailingSlash: 'never',
  // Compression drops the space between a line break and inline tags
  // like <strong>, gluing words together.
  compressHTML: false,
  integrations: [sitemap()],
});
