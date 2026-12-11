import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import claimAnchors from './src/lib/remark-claim-anchors.mjs';

export default defineConfig({
  site: process.env.PAGES_ORIGIN || 'https://song1248.github.io',
  base: process.env.PAGES_BASE ?? '/',
  trailingSlash: 'always',
  markdown: {
    processor: unified({ remarkPlugins: [claimAnchors] }),
  },
});
