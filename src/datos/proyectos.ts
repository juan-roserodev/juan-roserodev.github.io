import type { ImageMetadata } from 'astro';
import amantti from '../imagenes/amantti-cel.png';
import barca from '../imagenes/barca-cel.png';
import encriptador from '../imagenes/encriptador-cel.png';
import miPlata from '../imagenes/mi-plata-inicio.png';
import numero from '../imagenes/numero-cel.png';

const GITHUB = 'https://github.com/juan-roserodev';
const PAGINAS = 'https://juan-roserodev.github.io';

export interface Proyecto {
  id: string;
  /** Lo que se lee en la pestaña de la carpeta. */
  nombre: string;
  lema: string;
  descripcion: string;
  hechoCon: string;
  /** El color de la carpeta. Sale de los billetes de Mi plata, como todos los de la familia. */
  color: string;
  foto: ImageMetadata;
  /** Qué se ve en la foto, para quien no la puede ver. */
  alt: string;
  abrir: { texto: string; destino: string };
  codigo: string;
}

export const proyectos: Proyecto[] = [
  {
    id: 'mi-plata',
    nombre: 'Mi plata',
    lema: 'La app con la que cuadro mi mes',
    descripcion:
      'Qué me llega, qué debo y cuánto me queda libre de verdad. Se instala en el celular y abre sin internet.',
    hechoCon: 'JavaScript con módulos, PWA y Firebase',
    color: '#17734a',
    foto: miPlata,
    alt: 'Inicio de Mi plata: una billetera con billetes que asoman, $694.100 libres para gastar y un semáforo en verde.',
    abrir: { texto: 'Abrir Mi plata', destino: `${PAGINAS}/mi-plata/` },
    codigo: `${GITHUB}/mi-plata`,
  },
  {
    id: 'amantti',
    nombre: 'Amantti',
    lema: 'Una tienda de maquillaje con su panel',
    descripcion:
      'Uno dice con cuánto cuenta y la tienda muestra lo que alcanza. La hice solo, de la base de datos a la pantalla.',
    hechoCon: 'PHP, MySQL y JavaScript',
    color: '#6a45a0',
    foto: amantti,
    alt: 'La portada de Amantti en el celular: una cosmetiquera morada con productos que asoman y el total del look.',
    abrir: { texto: 'Ver la tienda', destino: '/amantti/' },
    codigo: `${GITHUB}/amantti-ecommerce-php`,
  },
  {
    id: 'barca',
    nombre: 'Barça 26-27',
    lema: 'La temporada, gol por gol',
    descripcion:
      'En computador es la grada del estadio y en celular, una bufanda que se teje. Cuando termina un partido, aparece solo.',
    hechoCon: 'HTML, CSS y JavaScript, con datos en vivo',
    color: '#2465ae',
    foto: barca,
    alt: 'La página del Barça en el celular: el marcador con los escudos y, debajo, la bufanda de la temporada.',
    abrir: { texto: 'Ver la página', destino: `${PAGINAS}/fc-barcelona-landing-page/` },
    codigo: `${GITHUB}/fc-barcelona-landing-page`,
  },
  {
    id: 'encriptador',
    nombre: 'Encriptador',
    lema: 'Mensajes que solo lee quien tiene la clave',
    descripcion:
      'Cambia cada vocal por un código mientras escribes. Lo mandas por WhatsApp con un enlace, y al trasluz se ve lo que decía.',
    hechoCon: 'HTML, CSS y JavaScript, sin librerías',
    color: '#be4f14',
    foto: encriptador,
    alt: 'El encriptador en el celular: un sobre de correo aéreo con el mensaje en clave y, debajo, las estampillas que son la clave.',
    abrir: { texto: 'Encriptar algo', destino: `${PAGINAS}/text-encryptor-js/` },
    codigo: `${GITHUB}/text-encryptor-js`,
  },
  {
    id: 'numero-secreto',
    nombre: 'Número secreto',
    lema: 'Un número, siete intentos y una caja fuerte',
    descripcion:
      'Se gira la perilla y se siguen las pistas. Con siete intentos alcanza siempre, y las pruebas lo juegan con los cien números.',
    hechoCon: 'HTML, CSS y JavaScript, sin librerías',
    color: '#80562b',
    foto: numero,
    alt: 'El juego en el celular: una caja fuerte con la perilla en el 80 y el semáforo en amarillo, porque está cerca.',
    abrir: { texto: 'Jugar', destino: `${PAGINAS}/JuegoDelNumeroSecreto/` },
    codigo: `${GITHUB}/JuegoDelNumeroSecreto`,
  },
];
