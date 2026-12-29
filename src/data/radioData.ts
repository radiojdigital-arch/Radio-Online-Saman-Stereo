export interface NewsArticle {
  id: string;
  category: 'Turismo' | 'Cultura' | 'Nuestra Gente' | 'Agenda';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  isTriptych?: boolean;
  featured?: boolean;
  body: string[];
}

export interface RadioProgram {
  id: string;
  dayGroup: 'Lunes a Viernes' | 'Sábados' | 'Domingos';
  startTime: string;
  endTime: string;
  startHour: number;
  endHour: number;
  title: string;
  host: string;
  genre: string;
  description: string;
}

export interface PodcastEpisode {
  id: string;
  category: 'Crónicas' | 'Cultura' | 'Campo';
  title: string;
  host: string;
  duration: string;
  date: string;
  description: string;
  toneBaseHz: number;
}

export interface CommunityMessage {
  id: string;
  type: 'saludo' | 'cancion';
  name: string;
  location: string;
  content: string;
  artist?: string;
  timestamp: string;
}

export interface RecentSong {
  id: string;
  title: string;
  artist: string;
  genre: 'Andina' | 'Tropical' | 'Popular';
  playedAt: string;
  duration: string;
  program: string;
  toneBaseHz: number;
}

export interface FavoritesState {
  programs: string[];
  podcasts: string[];
  songs: string[];
}

export const IMAGES = {
  heroMountains: '/src/assets/images/hero_samana_mountains_1796580637050.jpg',
  culturaPueblo: '/src/assets/images/cultura_pueblo_caldas_1796580636806.jpg',
  campoOriente: '/src/assets/images/campo_oriente_caldas_1796580637440.jpg',
  turismoLaguna: '/src/assets/images/turismo_laguna_samana_1796580638400.jpg',
} as const;

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'turismo-destino',
    category: 'Turismo',
    title: 'Nuestra tierra, un destino por descubrir',
    excerpt: 'Montañas, caminos y paisajes que nos invitan a volver a lo nuestro.',
    readTime: '4 min de lectura',
    date: '6 Dic 2026',
    author: 'Redacción Samaná Online',
    image: IMAGES.turismoLaguna,
    imageAlt: 'Laguna de San Diego rodeada de montañas verdes en Samaná, Caldas',
    featured: true,
    body: [
      'Entre la neblina que desciende al amanecer sobre las cuchillas del Oriente de Caldas, Samaná guarda algunos de los paisajes hídricos y boscosos más generosos de Colombia. Desde la Laguna de San Diego hasta los senderos cristalinos del Parque Nacional Natural Selva de Florencia, cada vereda ofrece una ruta viva de agua, avistamiento de aves y hospitalidad.',
      'En los últimos meses, familias campesinas y guías locales han consolidado recorridos de turismo comunitario que permiten caminar antiguos caminos reales, conocer procesos artesanales de panela y café de altura, y escuchar las historias de quienes cuidan las fuentes hídricas del Río La Miel.',
      'Desde Samaná Online Estéreo acompañamos estas iniciativas difundiendo rutas responsables, agenda de caminatas ecológicas y recomendaciones para quienes regresan al municipio en temporada de vacaciones.'
    ]
  },
  {
    id: 'cultura-voces',
    category: 'Cultura',
    title: 'Las voces que mantienen viva nuestra cultura',
    excerpt: 'Un espacio para las tradiciones y las historias de nuestra gente.',
    readTime: '5 min de lectura',
    date: '4 Dic 2026',
    author: 'Camila Osorio · Cultura',
    image: IMAGES.culturaPueblo,
    imageAlt: 'Calle tradicional caldense con balcones coloridos y flores en Samaná',
    isTriptych: true,
    body: [
      'En los balcones de madera pintados de azul, verde y amarillo aún resuenan las trovas, los tiples y las memorias de la arriería. Cada semana, gestores culturales de los corregimientos de Florencia, San Diego, Encimadas y Berlín comparten en nuestros micrófonos el trabajo silencioso de las bandas estudiantiles y los grupos de danza.',
      'La radio regional no solo acompaña la jornada diaria: también actúa como archivo sonoro vivo para que las nuevas generaciones reconozcan la música parrandera, los pasillos caldenses y los relatos orales de abuelos y fundadores.',
      'Este mes abrimos una convocatoria abierta para que colegios rurales y agrupaciones locales graben cápsulas de memoria cultural directamente desde sus veredas.'
    ]
  },
  {
    id: 'campo-historia',
    category: 'Nuestra Gente',
    title: 'El campo también tiene una historia que contar',
    excerpt: 'Una mirada a las manos que cultivan el futuro de nuestra región.',
    readTime: '6 min de lectura',
    date: '2 Dic 2026',
    author: 'Julián Henao · Ruralidad',
    image: IMAGES.campoOriente,
    imageAlt: 'Cafetales y montañas productivas del Oriente de Caldas al amanecer',
    body: [
      'Antes de las cinco de la mañana, cuando el café ya huele en las cocinas de las fincas cafeteras y cacaoteras, la radio se enciende en decenas de veredas de Samaná. En esas laderas empinadas, jóvenes caficultores combinan el saber tradicional de sus padres con prácticas de secado limpio y cafés especiales.',
      'Además del café y el cacao, la producción de aguacate, plátano y caña panelera sostiene el intercambio comercial con municipios hermanos como Norcasia, Victoria, Pensilvania y Marquetalia.',
      'En nuestro espacio matutino recogemos los precios locales de referencia, los avisos de las juntas de acción comunal y las voces de asociaciones de mujeres rurales que lideran proyectos productivos en el territorio.'
    ]
  },
  {
    id: 'agenda-encuentro',
    category: 'Agenda',
    title: 'Encuentro regional de música campesina y mercados verdes',
    excerpt: 'Productores y agrupaciones de todo el Oriente de Caldas se reúnen en el parque principal.',
    readTime: '3 min de lectura',
    date: '30 Nov 2026',
    author: 'Agenda Samaná',
    image: IMAGES.heroMountains,
    imageAlt: 'Panorámica montañosa del municipio de Samaná, Caldas',
    body: [
      'Este fin de semana la plaza principal será punto de encuentro para más de treinta familias productoras de café tostado en origen, miel de bosque, cacao artesanal y derivados lácteos de nuestras veredas.',
      'A partir de las 10:00 a. m. habrá presentaciones en vivo de agrupaciones de cuerda tradicional, transmisión especial de Samaná Online Estéreo y micrófono abierto para saludos a nuestros paisanos en otras ciudades del país y el exterior.'
    ]
  }
];

export const PROGRAM_SCHEDULE: RadioProgram[] = [
  {
    id: 'lv-despertar',
    dayGroup: 'Lunes a Viernes',
    startTime: '05:00',
    endTime: '08:00',
    startHour: 5,
    endHour: 8,
    title: 'Despertar Campesino',
    host: 'Don Albeiro Ramírez',
    genre: 'Música popular y servicio rural',
    description: 'El saludo madrugador a las veredas, mensajes comunitarios, clima del Oriente y clásicos de cuerda y carrilera.'
  },
  {
    id: 'lv-mananas',
    dayGroup: 'Lunes a Viernes',
    startTime: '08:00',
    endTime: '12:00',
    startHour: 8,
    endHour: 12,
    title: 'Mañanas de Samaná',
    host: 'Camila Osorio',
    genre: 'Actualidad regional y variedades',
    description: 'Entrevistas con líderes locales, noticias de Caldas, emprendimientos del municipio y éxitos tropicales y pop.'
  },
  {
    id: 'lv-tardes',
    dayGroup: 'Lunes a Viernes',
    startTime: '12:00',
    endTime: '17:00',
    startHour: 12,
    endHour: 17,
    title: 'Tardes del Oriente',
    host: 'Julián Henao',
    genre: 'Complacencias y tropical',
    description: 'Tu música pedida en vivo, saludos para quienes están lejos de casa, salsa clásica, vallenato y merengue.'
  },
  {
    id: 'lv-regreso',
    dayGroup: 'Lunes a Viernes',
    startTime: '17:00',
    endTime: '20:00',
    startHour: 17,
    endHour: 20,
    title: 'Camino a Casa',
    host: 'Mateo Valencia',
    genre: 'Baladas, boleros y memoria',
    description: 'Selección serena de música romántica del recuerdo, historias de nuestra tierra y resumen de la jornada.'
  },
  {
    id: 'lv-noche',
    dayGroup: 'Lunes a Viernes',
    startTime: '20:00',
    endTime: '05:00',
    startHour: 20,
    endHour: 24,
    title: 'Sonidos Nocturnos del Valle',
    host: 'Programación continua',
    genre: 'Selección musical sin pausas',
    description: 'Acompañamiento nocturno con música andina colombiana, boleros de colección y sonidos suaves.'
  },
  {
    id: 'sab-mercado',
    dayGroup: 'Sábados',
    startTime: '06:00',
    endTime: '11:00',
    startHour: 6,
    endHour: 11,
    title: 'Sábado de Plaza y Arriería',
    host: 'Don Albeiro Ramírez',
    genre: 'Folclor y tradiciones',
    description: 'Crónicas de fin de semana desde el comercio local, música guasca, bambucos y guabinas.'
  },
  {
    id: 'sab-fiesta',
    dayGroup: 'Sábados',
    startTime: '11:00',
    endTime: '18:00',
    startHour: 11,
    endHour: 18,
    title: 'Estéreo en Fiesta',
    host: 'Julián Henao',
    genre: 'Tropical y parrandera',
    description: 'Sábado de alegría con saludos en vivo para Samaná, Florencia, Norcasia, Victoria y colombianos en el exterior.'
  },
  {
    id: 'sab-serenata',
    dayGroup: 'Sábados',
    startTime: '18:00',
    endTime: '23:00',
    startHour: 18,
    endHour: 23,
    title: 'Serenata en los Balcones',
    host: 'Camila Osorio',
    genre: 'Tríos, rancheras y despecho',
    description: 'Las canciones dedicadas de los sábados por la noche para compartir en familia.'
  },
  {
    id: 'dom-raices',
    dayGroup: 'Domingos',
    startTime: '07:00',
    endTime: '12:00',
    startHour: 7,
    endHour: 12,
    title: 'Domingo de Raíces',
    host: 'Mateo Valencia',
    genre: 'Música andina e historias',
    description: 'Relatos patrimoniales de nuestras veredas, pasillos instrumentales y agenda cultural dominical.'
  },
  {
    id: 'dom-familia',
    dayGroup: 'Domingos',
    startTime: '12:00',
    endTime: '20:00',
    startHour: 12,
    endHour: 20,
    title: 'En Familia con Samaná',
    host: 'Equipo Samaná Online',
    genre: 'Clásicos de todos los tiempos',
    description: 'Lo mejor de la música latina, complacencias de oyentes y crónicas para cerrar la semana en paz.'
  }
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'pod-laguna',
    category: 'Crónicas',
    title: 'Voces de la Laguna de San Diego',
    host: 'Camila Osorio',
    duration: '18:40',
    date: '3 Dic 2026',
    description: 'Conversación con guías ambientales y habitantes de San Diego sobre la conservación del cráter volcánico y sus aves.',
    toneBaseHz: 220
  },
  {
    id: 'pod-cafe',
    category: 'Campo',
    title: 'Café de ladera y manos que siembran',
    host: 'Julián Henao',
    duration: '22:15',
    date: '28 Nov 2026',
    description: 'Visita sonora a tres fincas cafeteras de Samaná donde el relevo generacional apuesta por cafés de especialidad.',
    toneBaseHz: 246.94
  },
  {
    id: 'pod-arrieros',
    category: 'Cultura',
    title: 'Caminos de arriería entre montañas',
    host: 'Mateo Valencia',
    duration: '15:50',
    date: '21 Nov 2026',
    description: 'Memorias orales sobre las antiguas rutas de mula que conectaron a Samaná con el oriente caldense.',
    toneBaseHz: 196
  },
  {
    id: 'pod-florencia',
    category: 'Crónicas',
    title: 'Sonidos de la Selva de Florencia',
    host: 'Redacción Ambiental',
    duration: '14:25',
    date: '14 Nov 2026',
    description: 'Paisajes sonoros de quebradas cristalinas, ranas endémicas y proyectos de turismo responsable en el corregimiento.',
    toneBaseHz: 261.63
  }
];

export const INITIAL_COMMUNITY_MESSAGES: CommunityMessage[] = [
  {
    id: 'msg-1',
    type: 'saludo',
    name: 'Marta Lucía Gómez',
    location: 'Corregimiento de Florencia',
    content: 'Un abrazo grande para toda mi familia en la vereda El Congal y feliz jornada de cosecha para todos los caficultores.',
    timestamp: 'Hace 14 min'
  },
  {
    id: 'msg-2',
    type: 'cancion',
    name: 'Carlos Andrés Betancur',
    location: 'San Diego, Samaná',
    content: 'Para escuchar mientras preparamos el tinto de la tarde en la finca.',
    artist: 'El Camino de la Vida — Trío América',
    timestamp: 'Hace 32 min'
  },
  {
    id: 'msg-3',
    type: 'saludo',
    name: 'Jhonathan Aristizábal',
    location: 'Medellín (paisano de Samaná)',
    content: 'Siempre sintonizado desde la distancia recordando las montañas y la neblina de mi pueblo querido.',
    timestamp: 'Hace 1 hora'
  }
];

export const RECENT_SONGS: RecentSong[] = [
  {
    id: 'song-1',
    title: 'El Camino de la Vida',
    artist: 'Trío América',
    genre: 'Andina',
    playedAt: 'Hace 4 min',
    duration: '03:48',
    program: 'Mañanas de Samaná',
    toneBaseHz: 220
  },
  {
    id: 'song-2',
    title: 'Pueblito Viejo',
    artist: 'Garzón y Collazos',
    genre: 'Andina',
    playedAt: 'Hace 9 min',
    duration: '03:22',
    program: 'Mañanas de Samaná',
    toneBaseHz: 246.94
  },
  {
    id: 'song-3',
    title: 'La Piragua',
    artist: 'Guillermo Cubillos · Los Corraleros',
    genre: 'Tropical',
    playedAt: 'Hace 15 min',
    duration: '04:05',
    program: 'Tardes del Oriente',
    toneBaseHz: 261.63
  },
  {
    id: 'song-4',
    title: 'Soy Campesino',
    artist: 'Los Relicarios',
    genre: 'Popular',
    playedAt: 'Hace 21 min',
    duration: '03:36',
    program: 'Despertar Campesino',
    toneBaseHz: 196
  },
  {
    id: 'song-5',
    title: 'Los Guaduales',
    artist: 'Silva y Villalba',
    genre: 'Andina',
    playedAt: 'Hace 28 min',
    duration: '03:14',
    program: 'Domingo de Raíces',
    toneBaseHz: 233.08
  }
];

export function getCurrentProgram(): RadioProgram {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 6 = Sat
  const hour = now.getHours();

  const dayGroup: RadioProgram['dayGroup'] =
    day === 0 ? 'Domingos' : day === 6 ? 'Sábados' : 'Lunes a Viernes';

  const dayPrograms = PROGRAM_SCHEDULE.filter((p) => p.dayGroup === dayGroup);
  const match = dayPrograms.find((p) =>
    p.endHour > p.startHour
      ? hour >= p.startHour && hour < p.endHour
      : hour >= p.startHour || hour < p.endHour
  );

  return match ?? dayPrograms[0] ?? PROGRAM_SCHEDULE[0];
}
