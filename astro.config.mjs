import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwind from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import claimAnchors from './src/lib/remark-claim-anchors.mjs';

export default defineConfig({
  site: process.env.PAGES_ORIGIN || 'https://song1248.github.io',
  base: process.env.PAGES_BASE ?? '/',
  trailingSlash: 'always',
  integrations: [mdx(), react()],
  markdown: {
    processor: unified({
      remarkPlugins: [claimAnchors, remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  vite: { plugins: [tailwind()] },
});
