import { defineConfig } from 'tinacms';

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.TINA_BRANCH ||
  process.env.GITHUB_BRANCH ||
  process.env.HEAD ||
  'staging';

export default defineConfig({
  branch,

  // Set in .env or via GitHub secrets TINA_CLIENT_ID / TINA_TOKEN
  clientId: process.env.TINA_CLIENT_ID || process.env.NEXT_PUBLIC_TINA_CLIENT_ID || '',
  token: process.env.TINA_TOKEN || '',

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: 'uploads',
      publicFolder: 'public',
    },
  },
  schema: {
    collections: [
      {
        name: 'hero',
        label: 'Hero Slides',
        path: 'src/content/hero',
        format: 'md',
        fields: [
          {
            type: 'number',
            name: 'order',
            label: 'Order',
          },
          {
            type: 'string',
            name: 'type',
            label: 'Slide Type',
            options: ['photo', 'video', 'track'],
            required: true,
          },
          {
            type: 'image',
            name: 'src',
            label: 'Image / Media Source',
            required: true,
          },
          {
            type: 'string',
            name: 'alt',
            label: 'Alt Text',
            required: true,
          },
          {
            type: 'string',
            name: 'caption',
            label: 'Caption',
          },
          {
            type: 'string',
            name: 'ctaLabel',
            label: 'CTA Button Label',
          },
          {
            type: 'string',
            name: 'ctaHref',
            label: 'CTA Button Link',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Body',
            isBody: true,
          },
        ],
      },
      {
        name: 'tracks',
        label: 'Music Tracks',
        path: 'src/content/tracks',
        format: 'md',
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'datetime',
            name: 'releaseDate',
            label: 'Release Date',
            required: true,
          },
          {
            type: 'image',
            name: 'coverArt',
            label: 'Cover Art',
          },
          {
            type: 'string',
            name: 'audioSample',
            label: 'Audio Sample URL / File',
          },
          {
            type: 'string',
            name: 'smartLink',
            label: 'Smart Link (Listen everywhere URL)',
          },
          {
            type: 'boolean',
            name: 'featured',
            label: 'Feature on Homepage',
          },
          {
            type: 'object',
            name: 'streamingLinks',
            label: 'Streaming Links',
            fields: [
              { type: 'string', name: 'spotify', label: 'Spotify URL' },
              { type: 'string', name: 'appleMusic', label: 'Apple Music URL' },
              { type: 'string', name: 'amazonMusic', label: 'Amazon Music URL' },
              { type: 'string', name: 'youtubeMusic', label: 'YouTube Music URL' },
              { type: 'string', name: 'tidal', label: 'Tidal URL' },
              { type: 'string', name: 'deezer', label: 'Deezer URL' },
              { type: 'string', name: 'bandcamp', label: 'Bandcamp URL' },
              { type: 'string', name: 'soundcloud', label: 'SoundCloud URL' },
            ],
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Track Notes / Description',
            isBody: true,
          },
        ],
      },
      {
        name: 'events',
        label: 'Events & Performances',
        path: 'src/content/events',
        format: 'md',
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Event Title',
            isTitle: true,
            required: true,
          },
          {
            type: 'datetime',
            name: 'date',
            label: 'Date & Time',
            required: true,
          },
          {
            type: 'string',
            name: 'venue',
            label: 'Venue Name',
            required: true,
          },
          {
            type: 'string',
            name: 'city',
            label: 'City / Location',
            required: true,
          },
          {
            type: 'string',
            name: 'ticketUrl',
            label: 'Tickets / Event Link URL',
          },
          {
            type: 'string',
            name: 'status',
            label: 'Status',
            options: ['upcoming', 'past', 'cancelled'],
            required: true,
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Event Details',
            isBody: true,
          },
        ],
      },
      {
        name: 'gallery',
        label: 'Gallery (Photos & Videos)',
        path: 'src/content/gallery',
        format: 'md',
        fields: [
          {
            type: 'string',
            name: 'caption',
            label: 'Caption',
            required: true,
          },
          {
            type: 'string',
            name: 'type',
            label: 'Media Type',
            options: ['photo', 'video'],
            required: true,
          },
          {
            type: 'image',
            name: 'src',
            label: 'Photo Image or Video URL',
            required: true,
          },
          {
            type: 'image',
            name: 'thumbnail',
            label: 'Video Thumbnail (optional)',
          },
          {
            type: 'number',
            name: 'order',
            label: 'Display Order',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Notes',
            isBody: true,
          },
        ],
      },
      {
        name: 'press',
        label: 'Press & Reviews',
        path: 'src/content/press',
        format: 'md',
        fields: [
          {
            type: 'string',
            name: 'quote',
            label: 'Quote',
            required: true,
            ui: {
              component: 'textarea',
            },
          },
          {
            type: 'string',
            name: 'source',
            label: 'Source / Publication',
            required: true,
          },
          {
            type: 'datetime',
            name: 'date',
            label: 'Date',
            required: true,
          },
          {
            type: 'string',
            name: 'link',
            label: 'Article Link URL',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Context / Notes',
            isBody: true,
          },
        ],
      },
    ],
  },
});
