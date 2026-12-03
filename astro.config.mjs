// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build
export default defineConfig({
  site: 'https://whiteforgetech.co.uk',
  // 'directory' keeps clean URLs: /pdfredaction/ -> /pdfredaction/index.html,
  // matching the existing site and preserving search rankings.
  build: { format: 'directory' },
  integrations: [sitemap()],
  // Static output (default). No server runtime, deploys to Cloudflare Workers Static Assets.
});
