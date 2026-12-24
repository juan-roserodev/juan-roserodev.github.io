import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const tema of ['light', 'dark'] as const) {
  for (const pagina of ['/', '/404.html', '/amantti/', '/amantti/pedido.html']) {
    test(`${pagina} no tiene problemas de accesibilidad en modo ${tema}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      await page.goto(pagina);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
}

for (const ancho of [360, 768, 1280]) {
  test(`nada se sale de la pantalla a ${ancho} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/');
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra).toBe(0);
  });
}

test('los enlaces de la página llevan a algo que existe', async ({ page, request }) => {
  await page.goto('/');
  const destinos = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((enlaces) =>
    enlaces.map((enlace) => enlace.getAttribute('href')!),
  );
  for (const destino of new Set(destinos)) {
    const [ruta, seccion] = destino.split('#');
    if (seccion) await expect(page.locator(`[id="${seccion}"]`), destino).toHaveCount(1);
    if (ruta) expect((await request.get(ruta)).status(), destino).toBe(200);
  }
});

test('la hoja de vida y la imagen para compartir se publican', async ({ page, request }) => {
  await page.goto('/');
  const hoja = await page.getByRole('link', { name: 'Ver hoja de vida' }).getAttribute('href');
  expect((await request.get(hoja!)).headers()['content-type']).toContain('pdf');

  const imagen = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(new URL(imagen!).pathname)).headers()['content-type']).toContain('png');
});

test('la vitrina lleva a cada proyecto, y cada proyecto tiene demo y código', async ({ page }) => {
  await page.goto('/');
  const vitrina = page.getByRole('navigation', { name: 'Proyectos' }).getByRole('link');
  await expect(vitrina).toHaveCount(4);

  for (const mundo of await vitrina.all()) {
    const proyecto = page.locator((await mundo.getAttribute('href'))!);
    await expect(proyecto.getByRole('heading', { level: 2 })).toHaveCount(1);
    await expect(proyecto.getByRole('link', { name: /^Ver el código de / })).toHaveAttribute('href', /^https:\/\/github\.com\//);
  }
});

test('la copia de Amantti deja armar la bolsa y hacer un pedido de prueba', async ({ page }) => {
  await page.goto('/amantti/');
  await page.getByRole('button', { name: 'Agregar Labial Trendy a la bolsa' }).click();
  await page.getByRole('button', { name: /^Bolsa/ }).click();
  await expect(page.getByRole('dialog')).toContainText('$10.000');

  await page.getByRole('link', { name: 'Hacer el pedido' }).click();
  await page.getByRole('button', { name: 'Confirmar el pedido' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pedido de prueba recibido');
});

test('al elegir una pantalla de Mi plata, el teléfono la muestra', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-pantalla="inicio"]')).toBeVisible();

  await page.getByRole('radio', { name: 'Inicio' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('[data-pantalla="gastos"]')).toBeVisible();
  await expect(page.locator('[data-pantalla="inicio"]')).toBeHidden();
});

test.describe('formulario de contacto', () => {
  const servicio = 'https://formsubmit.co/ajax/**';

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Tu nombre').fill('Ana Pérez');
    await page.getByLabel('Tu correo').fill('ana@ejemplo.com');
    await page.getByLabel('Mensaje').fill('Hola, tenemos una vacante.');
  });

  test('avisa cuando el mensaje se envía', async ({ page }) => {
    let enviado: Record<string, string> = {};
    await page.route(servicio, async (ruta) => {
      enviado = ruta.request().postDataJSON();
      await ruta.fulfill({ json: { success: 'true' } });
    });

    await page.getByRole('button', { name: 'Enviar mensaje' }).click();
    await expect(page.getByRole('status')).toHaveText('Mensaje enviado. Te respondo a ana@ejemplo.com.');
    await expect(page.getByLabel('Mensaje')).toHaveValue('');
    expect(enviado).toMatchObject({ name: 'Ana Pérez', email: 'ana@ejemplo.com', _honey: '' });
  });

  test('si el servicio falla, da el correo y no borra lo escrito', async ({ page }) => {
    await page.route(servicio, (ruta) => ruta.abort());

    await page.getByRole('button', { name: 'Enviar mensaje' }).click();
    await expect(page.getByRole('status')).toContainText('juan.rosero.dev@gmail.com');
    await expect(page.getByLabel('Mensaje')).toHaveValue('Hola, tenemos una vacante.');
  });
});
