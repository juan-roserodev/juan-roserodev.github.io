export interface Cargo {
  cargo: string;
  empresa: string;
  /** Qué mostrar y qué leen los lectores de pantalla y los buscadores (AAAA-MM). */
  desde: [texto: string, fecha: string];
  hasta: [texto: string, fecha: string];
  logros: string[];
}

/** El trabajo en el SENA va aparte porque tiene su propia sección. */
export const sena = {
  cargo: 'Programador full stack junior',
  empresa: 'SENA, Fábrica de Software del Centro de Electricidad y Automatización Industrial',
  desde: ['Ago 2026', '2026-08'],
  hasta: ['Dic 2026', '2026-12'],
  logros: [
    'Migré las pantallas de ingreso, consultas, panel por perfil, usuarios, fichas y certificación.',
    'Soy autor de 24 pull requests con revisión, en un equipo de dos desarrolladores que ya fusionó 30.',
    'Implementé la autorización por perfil en un middleware, con pruebas para los 12 roles del sistema.',
    'Agregué reglas de negocio en servicios y modelos, como las validaciones de una carga masiva desde Excel.',
    'Cada cambio sale en su rama, con pruebas, y entra a main por pull request después de la revisión.',
  ],
  /** Antes y ahora del sistema. */
  cambios: [
    ['Laravel 5', 'Laravel 13'],
    ['Bootstrap 4', 'April UI y Tailwind CSS'],
    ['Pensado para computador', '23 pantallas que caben en el celular'],
  ],
  /** El renglón del total. */
  pruebas: { antes: '44 pruebas', ahora: 'Casi 1.000, con 91 % de cobertura' },
};

export const experiencia: Cargo[] = [
  {
    cargo: 'Agente de mesa de ayuda interna',
    empresa: 'Infomedia Service S.A.',
    desde: ['Mar 2026', '2026-03'],
    hasta: ['Jul 2026', '2026-07'],
    logros: [
      'Atendí a los usuarios internos en HubSpot y Active Directory, y armé las métricas del servicio cada mes y cada trimestre.',
    ],
  },
  {
    cargo: 'Ingeniero de soporte de aplicaciones N2',
    empresa: 'Infomedia Service S.A., proyecto Recamier',
    desde: ['Nov 2024', '2024-11'],
    hasta: ['Mar 2026', '2026-03'],
    logros: [
      'Resolví incidentes de aplicaciones web y de escritorio con consultas SQL multitabla sobre IBM Informix.',
      'Cerré entre 50 y 60 tickets al mes dentro de los acuerdos de servicio, con máximo 5 casos pendientes.',
      'Corregí datos en producción con transacciones: si algo no cuadraba, ROLLBACK.',
    ],
  },
  {
    cargo: 'Analista de información (practicante)',
    empresa: 'Tecnoquímicas (Tecnofar S.A.S.)',
    desde: ['Oct 2023', '2023-10'],
    hasta: ['Abr 2024', '2024-04'],
    logros: [
      'Diseñé formatos digitales de planta conectados a Oracle, con formularios y tableros de seguimiento para los operarios.',
    ],
  },
];

export const formacion = [
  {
    titulo: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información',
    lugar: 'SENA',
    fechas: '2022 a 2024',
  },
  {
    titulo: 'Programa Front-end y Habilidades Blandas, 327 horas',
    lugar: 'Oracle Next Education (ONE), Oracle y Alura Latam',
    fechas: '2024 a 2025',
  },
];
