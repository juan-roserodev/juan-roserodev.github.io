import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'pruebas',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: 'http://127.0.0.1:4321',
    // El Chrome que ya está instalado, en el computador y en GitHub Actions: no hay que descargar otro.
    channel: 'chrome',
    locale: 'es-CO',
  },
  // Las pruebas corren sobre el sitio ya construido, que es el que se publica.
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: !process.env.CI,
  },
});
