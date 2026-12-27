# Portafolio de Juan David Rosero

Mi página personal: qué hago, en qué he trabajado y cómo escribirme.

**[juan-roserodev.github.io](https://juan-roserodev.github.io/)**

![La portada del portafolio: el título a la izquierda y, a la derecha, una pila de carpetas de colores con una pestaña por proyecto](docs/captura.png)

La idea del diseño es un portafolio de verdad: una pila de carpetas. Cada proyecto tiene la suya, con su color y su nombre en la pestaña; al tocarla pasa adelante con una foto, qué hace y cómo abrirlo. Los colores y la letra son los de [Mi plata](https://github.com/juan-roserodev/mi-plata), para que todos mis proyectos se vean de la misma familia.

## Con qué está hecho

- **[Astro](https://astro.build)** construye páginas HTML listas. El único JavaScript que llega al navegador es el del formulario de contacto.
- **[TypeScript](https://www.typescriptlang.org)** revisa que los datos de los proyectos y la experiencia estén completos.
- **[Tailwind CSS 4](https://tailwindcss.com)**, con los colores y los tamaños del sitio definidos una sola vez en `src/estilos/global.css`.
- **[Playwright](https://playwright.dev) y [axe](https://github.com/dequelabs/axe-core)** para las pruebas.
- **GitHub Actions** revisa, construye, prueba y publica en GitHub Pages.

Las carpetas son botones de opción y CSS: se manejan con el mouse, con el dedo o con las flechas del teclado, y funcionan sin JavaScript.

La letra es [Archivo](https://github.com/Omnibus-Type/Archivo), con licencia SIL Open Font. Está en `src/letras/`, recortada a lo que usa el español.

## Estructura

```
src/datos/                Lo que cambia seguido: datos personales, experiencia, proyectos y herramientas
src/componentes/          Una sección de la página por archivo
src/layouts/              El <head>: título, descripción y lo que se ve al compartir el enlace
src/estilos/              Colores, tamaños y las piezas que se repiten
src/imagenes/             Las capturas; Astro las convierte a WebP en varios tamaños
public/                   Se publica tal cual: hoja de vida, ícono e imagen para compartir
src/letras/               La letra del sitio
public/amantti/           Copia de la tienda Amantti que funciona sin servidor
pruebas/                  Las pruebas del sitio
```

## Correrlo

Necesitas Node 22 y Google Chrome, que usan las pruebas.

```bash
npm install
npm run dev      # http://localhost:4321
```

| Comando | Qué hace |
|---|---|
| `npm run check` | Revisa los tipos |
| `npm run build` | Construye el sitio en `dist/` |
| `npm test` | Prueba el sitio construido, así que va después de `build` |

## Cambiar algo

- **Cambiar un proyecto:** su carpeta sale de `src/datos/proyectos.ts`: textos, color, foto y enlaces.
- **Actualizar la hoja de vida:** reemplaza el PDF en `public/Resources/` sin cambiarle el nombre, así los enlaces que ya compartí siguen sirviendo.
- **Actualizar la copia de Amantti:** se saca con `demo/exportar.php`, en [su repositorio](https://github.com/juan-roserodev/amantti-ecommerce-php).

Cada cambio va en una rama y entra por pull request. Al llegar a `main`, si las pruebas pasan, se publica solo.

## Qué revisan las pruebas

- Que no haya problemas de accesibilidad que axe detecte, en modo claro y oscuro.
- Que nada se salga de la pantalla a 320, 360, 768, 1024 y 1280 px.
- Que los enlaces internos, la hoja de vida y la imagen para compartir existan.
- Que cada carpeta se abra con las flechas del teclado y enlace la demo y el código de su proyecto.
- Que en la copia de Amantti funcione el catálogo por presupuesto y se pueda hacer un pedido de prueba.
- Que el formulario avise si el mensaje salió o no, sin borrar lo que la persona escribió.

`overrides`, en `package.json`, sube tres dependencias internas de Astro que tenían avisos de seguridad. Se puede quitar cuando Astro las actualice.

## Autor

**Juan David Rosero Reyes**, desarrollador de software full stack en Cali, Colombia.
[LinkedIn](https://www.linkedin.com/in/juan-roserodev) | [juan.rosero.dev@gmail.com](mailto:juan.rosero.dev@gmail.com)
