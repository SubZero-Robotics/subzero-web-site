// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';

// ---------------------------------------------------------------------------
// Where the site is hosted.
//
// Live site: https://team5690.org/
//
// The domain is set in this repository's Settings -> Pages. See "Web address"
// in README.md before changing either value.
// ---------------------------------------------------------------------------
const SITE = 'https://team5690.org';
const BASE = '/';

/**
 * Lets Markdown posts link to pages like "/gallery/" without knowing the
 * base path: root-relative links get the base prefixed at build time.
 * @type {import('satteri').HastPluginDefinition}
 */
const baseLinks = {
  name: 'base-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const prefix = BASE.replace(/\/$/, '');
      const href = node.properties?.href;
      if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//') && !href.startsWith(`${prefix}/`)) {
        ctx.setProperty(node, 'href', prefix + href);
      }
    },
  },
};

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [sitemap()],
  // Keeps the space between a word and a link that starts on the next line.
  compressHTML: true,
  markdown: {
    processor: satteri({ hastPlugins: [baseLinks] }),
  },
  image: {
    layout: 'constrained',
  },
  // Lets older iPads and Chromebooks use the light-dark() colors in global.css.
  vite: {
    build: { cssTarget: ['chrome90', 'edge90', 'firefox90', 'safari14'] },
  },
});
