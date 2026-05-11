// Astro config — Tailwind 4 is wired via PostCSS (see postcss.config.mjs)
// instead of @tailwindcss/vite, because the Vite-8 plugin path is currently
// unstable. We can switch back when @tailwindcss/vite stabilizes for Vite 8.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://guypianomusic.com',
  integrations: [sitemap()],
});
