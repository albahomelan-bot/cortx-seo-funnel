import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Замените site на ваш реальный домен после подключения в Cloudflare
export default defineConfig({
  site: 'https://cortx-seo-funnel.alba-homelan.workers.dev',
  integrations: [sitemap()],
  output: 'static',
});
