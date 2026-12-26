import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const tema of ['light', 'dark'] as const) {
  for (const pagina of ['/', '/404.html', '/amantti/', '/amantti/catalogo.html', '/amantti/pedido.html']) {
    test(`${pagina} no tiene problemas de accesibilidad en modo ${tema}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
      await page.goto(pagina);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
}

for (const ancho of [320, 360, 768, 1024, 1280]) {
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
  const hoja = await page.getByRole('link', { name: 'Hoja de vida' }).getAttribute('href');
  expect((await request.get(hoja!)).headers()['content-type']).toContain('pdf');

  const imagen = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(new URL(imagen!).pathname)).headers()['content-type']).toContain('png');
});

test('cada carpeta se abre con su pestaña y muestra la demo y el código', async ({ page }) => {
  await page.goto('/');
  const pestanas = page.getByRole('group', { name: 'Mis proyectos' }).getByRole('radio');
  const total = await pestanas.count();
  expect(total).toBeGreaterThan(3);

  await pestanas.first().focus();
  for (let i = 0; i < total; i++) {
    if (i) await page.keyboard.press('ArrowDown'); // con las flechas se pasa a la siguiente, sin mouse
    await expect(pestanas.nth(i)).toBeChecked();

    // Solo se ve lo de la carpeta de adelante.
    const abierta = page.locator('.carpeta:has(:checked)');
    await expect(abierta.getByRole('heading', { level: 2 })).toBeVisible();
    await expect(abierta.getByRole('link', { name: /^Ver el código de / })).toHaveAttribute('href', /^https:\/\/github\.com\//);
    await expect(page.locator('.carpetas').getByRole('link')).toHaveCount(2);
  }
});

test('la copia de Amantti deja armar la cosmetiquera y hacer un pedido de prueba', async ({ page }) => {
  await page.goto('/amantti/');
  await page.getByRole('button', { name: /^Llevar este look/ }).first().click();
  await expect(page.locator('[data-suma]')).toHaveText('$45.000');

  await page.getByRole('link', { name: 'Hacer el pedido' }).click();
  await page.getByRole('button', { name: 'Confirmar el pedido' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pedido de prueba recibido');
});

test('el catálogo de Amantti muestra lo que alcanza y lleva la cuenta', async ({ page }) => {
  await page.goto('/amantti/catalogo.html');
  await page.getByRole('radio', { name: '20 mil' }).check({ force: true });
  await expect(page.locator('[data-productos] li:visible')).toHaveCount(6);

  await page.getByRole('button', { name: 'Agregar Labial Trendy a la cosmetiquera' }).click();
  await expect(page.locator('[data-semaforo]')).toHaveText('Todavía te quedan $10.000');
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
