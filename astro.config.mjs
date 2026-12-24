// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://juan-roserodev.github.io',
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      // La letra se sirve desde el mismo sitio: no se le pide nada a Google.
      provider: fontProviders.local(),
      name: 'Parkinsans',
      cssVariable: '--letra-parkinsans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/parkinsans/files/parkinsans-latin-wght-normal.woff2'],
            weight: '300 800',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
});
