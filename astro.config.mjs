// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages define CF_PAGES=1 no build: publica em https://www.terrariempreendimentos.com.br.
// Fora dele (build local / npm run deploy) segue o GitHub Pages: https://evertonboing13.github.io/terrari-site
const cloudflare = process.env.CF_PAGES === '1';

export default defineConfig({
  site: cloudflare ? 'https://www.terrariempreendimentos.com.br' : 'https://evertonboing13.github.io',
  base: cloudflare ? '/' : '/terrari-site',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
});
