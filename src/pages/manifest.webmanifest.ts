import type { APIRoute } from 'astro';
import { siteConfig } from '../data/siteConfig';
import { withBase } from '../utils/paths';

export const GET: APIRoute = () => {
  const manifest = {
    name: `${siteConfig.brandName} – Nienburg (Weser)`,
    short_name: siteConfig.brandName,
    description: `${siteConfig.tagline} – Speisekarte & Schnellbestellung für Nienburg (Weser).`,
    lang: 'de',
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#FFFFFF',
    theme_color: '#D91B1B',
    categories: ['food', 'shopping'],
    icons: [
      {
        src: withBase('/icons/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: withBase('/icons/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: withBase('/icons/icon-maskable-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: withBase('/icons/icon-maskable-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
