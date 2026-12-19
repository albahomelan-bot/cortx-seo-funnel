import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Замените site на ваш реальный домен после подключения в Cloudflare
export default defineConfig({
  site: 'https://cortx.alba-automation.top',
  integrations: [sitemap()],
  output: 'static',
});
