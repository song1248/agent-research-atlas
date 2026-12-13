import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import claimAnchors from './src/lib/remark-claim-anchors.mjs';
import inlineComparisons from './src/lib/rehype-inline-comparisons.mjs';
import claimExamples from './src/lib/rehype-claim-examples.mjs';

const base = process.env.PAGES_BASE ?? '/';

export default defineConfig({
  site: process.env.PAGES_ORIGIN || 'https://song1248.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      remarkPlugins: [claimAnchors],
      rehypePlugins: [[inlineComparisons, { base }], [claimExamples, { base }]],
    }),
  },
});
