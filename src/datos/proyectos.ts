const GITHUB = 'https://github.com/juan-roserodev';
const PAGINAS = 'https://juan-roserodev.github.io';

export interface Proyecto {
  /** También es el ancla de su sección y el nombre de su mundo en la portada. */
  id: 'mi-plata' | 'amantti' | 'barca' | 'encriptador';
  nombre: string;
  lema: string;
  descripcion: string;
  /** Lo que vale la pena contar de cómo está hecho. */
  adentro: string[];
  hechoCon: string;
  abrir: { texto: string; destino: string };
  codigo: string;
}

export const proyectos: Proyecto[] = [
  {
    id: 'mi-plata',
    nombre: 'Mi plata',
    lema: 'Una app donde la plata se ve como plata',
    descripcion:
      'La hice para cuadrar mi propio mes: qué me llega, qué debo y cuánto me queda libre de verdad. Se instala en el celular, abre sin internet y es la que uso.',
    adentro: [
      '76 pruebas automatizadas revisan que las cuentas cuadren.',
      'La copia en la nube es opcional, y cada cuenta solo puede leer y escribir lo suyo.',
      'Trae un ejemplo con datos inventados, para mirarla sin llenar nada.',
    ],
    hechoCon: 'JavaScript con módulos, PWA y Firebase',
    abrir: { texto: 'Abrir Mi plata', destino: `${PAGINAS}/mi-plata/` },
    codigo: `${GITHUB}/mi-plata`,
  },
  {
    id: 'amantti',
    nombre: 'Amantti',
    lema: 'Una tienda de maquillaje que se recorre por tonos',
    descripcion:
      'La portada es una paleta de sombras: cada categoría es un color, y ese color la sigue en el catálogo, en la bolsa y en el panel de administración. La hice solo, de la base de datos a la pantalla.',
    adentro: [
      'El pedido se guarda en una transacción: si un producto ya no alcanza, no queda nada a medias.',
      'El rol se revisa en el servidor en cada página del panel, y los formularios llevan token contra CSRF.',
      'Las pruebas hacen pedidos de verdad y revisan el total y las existencias en la base de datos.',
    ],
    hechoCon: 'PHP, MySQL, JavaScript y Bootstrap en el panel',
    abrir: { texto: 'Recorrer la tienda', destino: '/amantti/' },
    codigo: `${GITHUB}/amantti-ecommerce-php`,
  },
  {
    id: 'barca',
    nombre: 'La temporada del Barça',
    lema: 'Cada raya es un partido',
    descripcion:
      'Las rayas azulgranas son el gráfico: su altura son los goles. También se puede armar el once y compartirlo con un enlace. Fue mi primera página web, y la rehíce con la temporada 2026-27.',
    adentro: [
      'Todo sale de un solo archivo de datos; una prueba avisa si algo no cuadra.',
      'Se recorre con el mouse, con el dedo o con las flechas del teclado.',
      'La versión vieja pesaba más de 10 MB; esta, menos de 200 KB.',
    ],
    hechoCon: 'HTML, CSS y JavaScript, sin librerías',
    abrir: { texto: 'Ver la temporada', destino: `${PAGINAS}/fc-barcelona-landing-page/` },
    codigo: `${GITHUB}/fc-barcelona-landing-page`,
  },
  {
    id: 'encriptador',
    nombre: 'Encriptador',
    lema: 'Disfraza las vocales de tu mensaje',
    descripcion:
      'Cada vocal tiene un color y un código. Uno escribe, el mensaje se transforma al instante y se manda por WhatsApp; quien tenga la clave lo lee.',
    adentro: [
      'El cifrado recorre el texto una sola vez y está separado de la pantalla.',
      'Una prueba encripta y desencripta 2.000 mensajes al azar.',
      'Nació como reto de Oracle Next Education y Alura.',
    ],
    hechoCon: 'HTML, CSS y JavaScript, sin librerías',
    abrir: { texto: 'Encriptar algo', destino: `${PAGINAS}/text-encryptor-js/` },
    codigo: `${GITHUB}/text-encryptor-js`,
  },
];

/** Los que van en una línea, sin sección propia. */
export const otros = [
  {
    nombre: 'AluraFlix',
    descripcion: 'videos por categorías, mi primer proyecto en React',
    codigo: `${GITHUB}/aluraflix-react-video-platform`,
  },
  {
    nombre: 'este portafolio',
    descripcion: 'hecho con Astro, TypeScript y Tailwind CSS',
    codigo: `${GITHUB}/juan-roserodev.github.io`,
  },
];
