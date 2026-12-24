export interface Proyecto {
  nombre: string;
  descripcion: string;
  codigo: string;
  demo?: string;
}

const GITHUB = 'https://github.com/juan-roserodev';
const PAGINAS = 'https://juan-roserodev.github.io';

export const miPlata = {
  app: `${PAGINAS}/mi-plata/`,
  codigo: `${GITHUB}/mi-plata`,
};

export const amantti = {
  codigo: `${GITHUB}/amantti-ecommerce-php`,
  video: `${GITHUB}/amantti-ecommerce-php/blob/main/Proyect-Amantti/Videos/Video-Resultado-Final.mp4`,
};

export const otros: Proyecto[] = [
  {
    nombre: 'Este portafolio',
    descripcion:
      'Hecho con Astro, TypeScript y Tailwind CSS. Cada cambio pasa por pruebas y se publica solo con GitHub Actions.',
    codigo: `${GITHUB}/juan-roserodev.github.io`,
  },
  {
    nombre: 'AluraFlix',
    descripcion: 'Videos por categorías, con reproductor y formularios validados. Mi primer proyecto en React.',
    codigo: `${GITHUB}/aluraflix-react-video-platform`,
  },
  {
    nombre: 'Encriptador de texto',
    descripcion: 'Cifra y descifra mensajes en el navegador, con JavaScript puro.',
    codigo: `${GITHUB}/text-encryptor-js`,
    demo: `${PAGINAS}/text-encryptor-js/`,
  },
  {
    nombre: 'Página del FC Barcelona',
    descripcion: 'Mi primera página web: adaptable, con carrusel y preguntas frecuentes.',
    codigo: `${GITHUB}/fc-barcelona-landing-page`,
    demo: `${PAGINAS}/fc-barcelona-landing-page/`,
  },
];
