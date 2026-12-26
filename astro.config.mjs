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
      name: 'Archivo',
      cssVariable: '--letra-archivo',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/letras/archivo.woff2'], weight: '400 800', stretch: '100% 120%', style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
