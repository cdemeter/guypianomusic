/**
 * Content Collections — Astro 6 Content Layer API.
 *
 * Five collections drive every dynamic surface on the site:
 *   - hero     : carousel slides (Phase 4 consumer)
 *   - tracks   : discography + streaming links + smart link (Phase 4–5)
 *   - events   : upcoming + past performances (Phase 5)
 *   - gallery  : photo / video grid (Phase 5)
 *   - press    : EPK quotes (Phase 5)
 *
 * Each entry is a Markdown / MDX file under `src/content/<collection>/`.
 * Frontmatter is validated by zod schemas below — invalid frontmatter fails
 * the build, which gives the client (via TinaCMS in Phase 6) immediate feedback.
 *
 * Image fields use `image()` so `astro:assets` can emit responsive WebP/AVIF.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Per-track streaming service URLs. All optional — the UI renders only the
 * services that exist on a given track.
 */
const streamingLinksSchema = z
  .object({
    spotify:      z.string().url(),
    appleMusic:   z.string().url(),
    amazonMusic:  z.string().url(),
    youtubeMusic: z.string().url(),
    tidal:        z.string().url(),
    deezer:       z.string().url(),
    bandcamp:     z.string().url(),
    soundcloud:   z.string().url(),
  })
  .partial();

const hero = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/hero' }),
  schema: ({ image }) =>
    z.object({
      order: z.number().default(0),
      type: z.enum(['photo', 'video', 'track']),
      // Local files use image(); external URLs (e.g. YouTube, mp4) use a string.
      src: z.union([image(), z.string()]),
      alt: z.string(),
      caption: z.string().optional(),
      ctaLabel: z.string().optional(),
      ctaHref: z.string().optional(),
    }),
});

const tracks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tracks' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      releaseDate: z.coerce.date(),
      coverArt: image().optional(),
      // Short audio preview (mp3 in /public or remote URL). Inline players use this.
      audioSample: z.string().optional(),
      streamingLinks: streamingLinksSchema.optional(),
      // Single "Listen everywhere" smart link (Songwhip / Linkfire / Feature.fm / song.link).
      // When present, the UI prefers this over the per-service buttons.
      smartLink: z.string().url().optional(),
      // Whether to surface this track in homepage / featured sections.
      featured: z.boolean().default(false),
    }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    venue: z.string(),
    city: z.string(),
    ticketUrl: z.string().url().optional(),
    status: z.enum(['upcoming', 'past', 'cancelled']).default('upcoming'),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      caption: z.string(),
      type: z.enum(['photo', 'video']),
      // Local image() for photos; string URL for videos (YouTube/Vimeo) or hotlinked photos.
      src: z.union([image(), z.string()]),
      thumbnail: image().optional(),
      order: z.number().default(0),
    }),
});

const press = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/press' }),
  schema: z.object({
    quote: z.string(),
    source: z.string(),
    date: z.coerce.date(),
    link: z.string().url().optional(),
  }),
});

export const collections = { hero, tracks, events, gallery, press };
