// Astro config — Tailwind 4 is wired via PostCSS (see postcss.config.mjs)
// instead of @tailwindcss/vite, because the Vite-8 plugin path is currently
// unstable. We can switch back when @tailwindcss/vite stabilizes for Vite 8.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// The build can be deployed at a sub-path by setting BASE_URL (e.g. "/stg/").
// Defaults to "/" for production builds at the site root.
const base = process.env.BASE_URL ?? '/';

// https://astro.build/config
export default defineConfig({
  site: 'https://guypianomusic.com',
  base,
  integrations: [
    sitemap(),
    icon({
      // Lucide for UI icons; simple-icons for brand glyphs (Spotify, Apple Music, etc.)
      include: {
        lucide: ['*'],
        'simple-icons': ['*'],
      },
    }),
  ],
});
