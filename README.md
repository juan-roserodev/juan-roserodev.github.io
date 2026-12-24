# Portafolio de Juan David Rosero

Mi página personal: qué hago, en qué he trabajado y cómo escribirme.

**[juan-roserodev.github.io](https://juan-roserodev.github.io/)**

![La portada del portafolio, con los cuatro proyectos en una vitrina](docs/captura.png)

La idea del diseño es una vitrina. La página usa pocos colores propios (un azul de luz LED, la noche y el mango de los botones) y deja que cada proyecto traiga los suyos, con su letra y una miniatura hecha en código: los billetes de Mi plata, la paleta de Amantti, las rayas del Barça y las vocales del encriptador.

## Con qué está hecho

- **[Astro](https://astro.build)** construye páginas HTML listas. El único JavaScript que llega al navegador es el del formulario de contacto.
- **[TypeScript](https://www.typescriptlang.org)** revisa que los datos de los proyectos y la experiencia estén completos.
- **[Tailwind CSS 4](https://tailwindcss.com)**, con los colores y los tamaños del sitio definidos una sola vez en `src/estilos/global.css`.
- **[Playwright](https://playwright.dev) y [axe](https://github.com/dequelabs/axe-core)** para las pruebas.
- **GitHub Actions** revisa, construye, prueba y publica en GitHub Pages.

La letra es [Parkinsans](https://github.com/redstonedesign/parkinsans) y se sirve desde el mismo sitio. Las de los proyectos están en `src/letras/`, recortadas a los pocos caracteres que se escriben con ellas.

## Estructura

```
src/datos/                Lo que cambia seguido: datos personales, experiencia, proyectos y herramientas
src/componentes/          Una sección de la página por archivo
src/componentes/mundos/   Las cuatro miniaturas de la vitrina
src/layouts/              El <head>: título, descripción y lo que se ve al compartir el enlace
src/estilos/              Colores, tamaños y las piezas que se repiten
src/imagenes/             Las capturas; Astro las convierte a WebP en varios tamaños
public/                   Se publica tal cual: hoja de vida, ícono e imagen para compartir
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

- **Cambiar un proyecto:** sus textos están en `src/datos/proyectos.ts` y sus capturas en `src/componentes/Proyectos.astro`.
- **Actualizar la hoja de vida:** reemplaza el PDF en `public/Resources/` sin cambiarle el nombre, así los enlaces que ya compartí siguen sirviendo.
- **Actualizar la copia de Amantti:** se saca con `demo/exportar.php`, en [su repositorio](https://github.com/juan-roserodev/amantti-ecommerce-php).

Cada cambio va en una rama y entra por pull request. Al llegar a `main`, si las pruebas pasan, se publica solo.

## Qué revisan las pruebas

- Que no haya problemas de accesibilidad que axe detecte, en modo claro y oscuro.
- Que nada se salga de la pantalla a 360, 768 y 1280 px.
- Que los enlaces internos, la hoja de vida y la imagen para compartir existan.
- Que la vitrina lleve a los cuatro proyectos y que cada uno enlace su código.
- Que en la copia de Amantti se pueda armar la bolsa y hacer un pedido de prueba.
- Que el selector de Mi plata funcione con el teclado.
- Que el formulario avise si el mensaje salió o no, sin borrar lo que la persona escribió.

`overrides`, en `package.json`, sube tres dependencias internas de Astro que tenían avisos de seguridad. Se puede quitar cuando Astro las actualice.

## Autor

**Juan David Rosero Reyes**, desarrollador de software full stack en Cali, Colombia.
[LinkedIn](https://www.linkedin.com/in/juan-roserodev) | [juan.rosero.dev@gmail.com](mailto:juan.rosero.dev@gmail.com)
