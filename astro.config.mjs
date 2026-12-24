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
      name: 'Mona Sans',
      cssVariable: '--letra-mona',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2'],
            weight: '200 900',
            stretch: '75% 125%',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
});
