export type InaugurationCategory =
  | 'todas'
  | 'corte-cinta'
  | 'muestra-decoracion'
  | 'comunidad-equipo';

export interface InaugurationPhoto {
  id: string;
  plateNumber: string;
  file: string;
  category: Exclude<InaugurationCategory, 'todas'>;
  categoryLabel: string;
  title: string;
  caption: string;
  dateLabel: string;
  locationNote: string;
  photoSrc: string;
}

export interface FeaturedInaugurationMoment {
  id: string;
  plateIndex: number;
  categoryLabel: string;
  title: string;
  caption: string;
  dateLabel: string;
  photoSrc: string;
}

export interface EmpowermentDimension {
  num: number;
  title: string;
  description: string;
  iconName:
    | 'users'
    | 'coins'
    | 'landmark'
    | 'scale'
    | 'graduation-cap'
    | 'sun'
    | 'laptop'
    | 'utensils'
    | 'heart-pulse'
    | 'trophy'
    | 'palette'
    | 'megaphone';
  tone: 'rose' | 'gold';
}

export type ProgramKey =
  | 'proteccion'
  | 'formacion'
  | 'emprendimiento'
  | 'bienestar'
  | 'humanitaria'
  | 'cooperacion';

export interface ProgramItem {
  key: ProgramKey;
  articleRef: string;
  title: string;
  shortDesc: string;
  footerTag: string;
  fullBadge: string;
  fullDesc: string;
  benefits: string[];
  coverPhotoSrc?: string;
  galleryPhotos?: GalleryPhotoItem[];
}

export type StatuteCategory =
  | 'todas'
  | 'programas'
  | 'emprendimiento'
  | 'alianzas'
  | 'gobernanza';

export interface StatuteItem {
  num: number;
  cat: Exclude<StatuteCategory, 'todas'>;
  catLabel: string;
  text: string;
}

export const SITE_IMAGES = {
  hero: '/assets/enhanced/82_1b65c504.jpeg',
  heroVideo: '/assets/aistudio/VIDEO_INICIAL_efba6f5b.mp4',
  corteCinta: '/assets/enhanced/57_d00e8dbb.jpeg',
  muestraArtesanal: '/assets/enhanced/82_1b65c504.jpeg',
  comunidadUnion: '/assets/enhanced/5_4fba0d02.jpeg',
  objetoSocial: '/assets/enhanced/5_4fba0d02.jpeg',
  alianzasCooperacion: '/assets/enhanced/2_dcc9ded1.jpeg',
  emprendimientoPortada: '/assets/enhanced/MANUALIDAD_d363b575.jpeg',
} as const;

export interface GalleryPhotoItem {
  id: string;
  plateNumber: string;
  file: string;
  category: string;
  categoryLabel: string;
  title: string;
  caption: string;
  dateLabel: string;
  locationNote: string;
  photoSrc: string;
}

export const ENTREPRENEURSHIP_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'emp-01',
    plateNumber: 'Taller 01',
    file: 'ESTAMPADO.jpeg',
    category: 'taller-estampado',
    categoryLabel: 'Taller de Estampado',
    title: 'Operación de prensa térmica y sublimación',
    caption:
      'Mujer emprendedora ajustando y aplicando calor controlado en la plancha profesional King Press para estampar prendas textiles de su unidad productiva.',
    dateLabel: 'Unidad Productiva · Estampado',
    locationNote: 'Taller de producción textil',
    photoSrc: '/assets/enhanced/ESTAMPADO_2e82b964.jpeg',
  },
  {
    id: 'emp-02',
    plateNumber: 'Taller 02',
    file: 'ESTAMPADO_2.jpeg',
    category: 'taller-estampado',
    categoryLabel: 'Taller de Estampado',
    title: 'Transferencia de diseño sobre prenda',
    caption:
      'Proceso técnico de apertura de la plancha térmica tras fijar la ilustración sobre camiseta blanca, garantizando acabado duradero listo para venta.',
    dateLabel: 'Unidad Productiva · Estampado',
    locationNote: 'Estación de termofijado',
    photoSrc: '/assets/enhanced/ESTAMPADO_2_b30e3188.jpeg',
  },
  {
    id: 'emp-03',
    plateNumber: 'Taller 03',
    file: 'ESTAMPADO_3.jpeg',
    category: 'taller-estampado',
    categoryLabel: 'Producto Terminado',
    title: 'Prenda terminada lista para comercialización',
    caption:
      'Resultado final del taller de emprendimiento: camiseta estampada a todo color lista para exhibición en ferias y redes de comercialización solidaria (Art. 6.3 y 6.12).',
    dateLabel: 'Unidad Productiva · Estampado',
    locationNote: 'Muestra comercial',
    photoSrc: '/assets/enhanced/ESTAMPADO_3_6cd5f587.jpeg',
  },
  {
    id: 'emp-04',
    plateNumber: 'Taller 04',
    file: 'MATERIAL.jpeg',
    category: 'taller-artesania',
    categoryLabel: 'Insumos y Artesanías',
    title: 'Pintura artística, pinceles y piezas decorativas',
    caption:
      'Mesa de trabajo con pinturas acrílicas, pinceles, paletas y portarretratos florales pintados a mano para unidades productivas de artesanías y manualidades (Art. 6.3 y 6.7).',
    dateLabel: 'Unidad Productiva · Artesanías',
    locationNote: 'Mesa de pintura y manualidades',
    photoSrc: '/assets/enhanced/MATERIAL_8ab1fdb1.jpeg',
  },
  {
    id: 'emp-05',
    plateNumber: 'Taller 05',
    file: 'ROSA_MANUALIDAD.jpeg',
    category: 'taller-artesania',
    categoryLabel: 'Tejido y Manualidades',
    title: 'Rosa artesanal tejida a mano en crochet',
    caption:
      'Detalle de rosa en hilo fucsia tejida manualmente en técnica crochet como pieza de bisutería, decoración y comercialización solidaria (Art. 6.3 y 6.7).',
    dateLabel: 'Unidad Productiva · Tejido',
    locationNote: 'Taller de manualidades y tejido',
    photoSrc: '/assets/enhanced/ROSA_MANUALIDAD_a9780049.jpeg',
  },
  {
    id: 'emp-06',
    plateNumber: 'Taller 06',
    file: 'MANUALIDAD_ROSA.jpeg',
    category: 'taller-artesania',
    categoryLabel: 'Tejido y Manualidades',
    title: 'Colección de rosas tejidas en variedad de tonos',
    caption:
      'Producción artesanal de rosas en hilo rosa pastel, fucsia y vino tinto elaboradas por mujeres emprendedoras para ferias y mercados locales (Art. 6.3 y 6.12).',
    dateLabel: 'Unidad Productiva · Tejido',
    locationNote: 'Muestra artesanal de tejido',
    photoSrc: '/assets/enhanced/MANUALIDAD_ROSA_d363b575.jpeg',
  },
  {
    id: 'emp-07',
    plateNumber: 'Jornada 07',
    file: '95.jpeg',
    category: 'formacion-acompanamiento',
    categoryLabel: 'Formación y Liderazgo',
    title: 'Sesión de orientación y capacitación emprendedora',
    caption:
      'Espacio formativo dirigido por la dirección de la Fundación para fortalecer capacidades organizativas, liderazgo femenino y generación de ingresos (Art. 6.2 y 6.8).',
    dateLabel: 'Formación Integral',
    locationNote: 'Salón de capacitación',
    photoSrc: '/assets/enhanced/95_3196380d.jpeg',
  },
  {
    id: 'emp-08',
    plateNumber: 'Jornada 08',
    file: '96.jpeg',
    category: 'formacion-acompanamiento',
    categoryLabel: 'Acompañamiento Integral',
    title: 'Círculo de acompañamiento espiritual y comunitario',
    caption:
      'Encuentro de fortalecimiento espiritual, apoyo psicosocial y cohesión familiar junto a participantes, familias y aliados de la Fundación (Art. 6.4).',
    dateLabel: 'Bienestar Espiritual y Social',
    locationNote: 'Salón comunitario',
    photoSrc: '/assets/enhanced/96_1ad7f281.jpeg',
  },
];

export const FEATURED_INAUGURATION_MOMENTS: FeaturedInaugurationMoment[] = [
  {
    id: 'feat-cinta',
    plateIndex: 0,
    categoryLabel: 'Corte de Cinta',
    title: 'Apertura oficial de la sede comunitaria',
    caption:
      'La fundadora realiza el corte de cinta palo de rosa acompañada por vecinas y asistentes frente al emblema de la Fundación.',
    dateLabel: '16 de octubre de 2026',
    photoSrc: '/assets/enhanced/57_d00e8dbb.jpeg',
  },
  {
    id: 'feat-muestra',
    plateIndex: 5,
    categoryLabel: 'Muestra y Decoración',
    title: 'Exhibición de emprendimientos y emblema oficial',
    caption:
      'Camisetas institucionales, artesanías y muestra productiva bajo el arco en dorado, negro y palo de rosa.',
    dateLabel: '16 de octubre de 2026',
    photoSrc: '/assets/enhanced/82_1b65c504.jpeg',
  },
  {
    id: 'feat-comunidad',
    plateIndex: 8,
    categoryLabel: 'Comunidad y Equipo',
    title: 'Encuentro comunitario y fotografía grupal',
    caption:
      'Familias, vecinas, aliados e integrantes celebrando unidos el inicio de actividades de Fundación Mujeres de Gloria.',
    dateLabel: '16 de octubre de 2026',
    photoSrc: '/assets/enhanced/5_4fba0d02.jpeg',
  },
];

export const INAUGURATION_PHOTOS: InaugurationPhoto[] = [
  {
    id: 'in-01',
    plateNumber: 'Lám. 01',
    file: '57.jpeg',
    category: 'corte-cinta',
    categoryLabel: 'Corte de Cinta',
    title: 'Corte de cinta inaugural',
    caption:
      'Momento simbólico de apertura oficial con cinta palo de rosa y el respaldo de la comunidad frente al pendón de Fundación Mujeres de Gloria.',
    dateLabel: 'Acto Inaugural · 16 oct 2026',
    locationNote: 'Entrada principal de la sede',
    photoSrc: '/assets/enhanced/57_d00e8dbb.jpeg',
  },
  {
    id: 'in-02',
    plateNumber: 'Lám. 02',
    file: '58.jpeg',
    category: 'corte-cinta',
    categoryLabel: 'Corte de Cinta',
    title: 'Apertura oficial con cinta y comunidad',
    caption:
      'Celebración del inicio de actividades en el sector con la participación de vecinas e invitadas en la entrada de la sede.',
    dateLabel: 'Acto Inaugural · 16 oct 2026',
    locationNote: 'Pórtico de bienvenida',
    photoSrc: '/assets/enhanced/58_251ca519.jpeg',
  },
  {
    id: 'in-03',
    plateNumber: 'Lám. 03',
    file: '60.jpeg',
    category: 'corte-cinta',
    categoryLabel: 'Corte de Cinta',
    title: 'Palabras y bienvenida en el acto inaugural',
    caption:
      'Saludo y presentación del propósito social de la Fundación ante las familias y asistentes reunidos en la jornada.',
    dateLabel: 'Acto Inaugural · 16 oct 2026',
    locationNote: 'Atrio comunitario',
    photoSrc: '/assets/enhanced/60_efe90d1c.jpeg',
  },
  {
    id: 'in-04',
    plateNumber: 'Lám. 04',
    file: '54.jpeg',
    category: 'comunidad-equipo',
    categoryLabel: 'Comunidad y Equipo',
    title: 'Acompañamiento comunitario en la entrada',
    caption:
      'Participación cercana de mujeres y vecinos de la comunidad sumándose al lanzamiento oficial de la Fundación.',
    dateLabel: 'Jornada Inaugural · 16 oct 2026',
    locationNote: 'Acceso principal',
    photoSrc: '/assets/enhanced/54_a7e2cf69.jpeg',
  },
  {
    id: 'in-05',
    plateNumber: 'Lám. 05',
    file: '53.jpeg',
    category: 'comunidad-equipo',
    categoryLabel: 'Comunidad y Equipo',
    title: 'Participación de asistentes e invitados',
    caption:
      'Asistentes e invitados compartiendo la apertura de este espacio dedicado al empoderamiento y bienestar integral.',
    dateLabel: 'Jornada Inaugural · 16 oct 2026',
    locationNote: 'Zona de recepción',
    photoSrc: '/assets/enhanced/53_1f2217de.jpeg',
  },
  {
    id: 'in-06',
    plateNumber: 'Lám. 06',
    file: '82.jpeg',
    category: 'muestra-decoracion',
    categoryLabel: 'Muestra y Decoración',
    title: 'Exhibición de emprendimientos y banner oficial',
    caption:
      'Presentación de camisetas institucionales y piezas artesanales en la mesa central junto al pendón de Fundación Mujeres de Gloria y el arco de globos.',
    dateLabel: 'Salón Inaugural · 16 oct 2026',
    locationNote: 'Mesa de emprendimientos',
    photoSrc: '/assets/enhanced/82_1b65c504.jpeg',
  },
  {
    id: 'in-07',
    plateNumber: 'Lám. 07',
    file: '88.jpeg',
    category: 'muestra-decoracion',
    categoryLabel: 'Muestra y Decoración',
    title: 'Equipo y aliados frente al banner institucional',
    caption:
      'Encuentro del equipo y aliados frente al banner de Fundación Mujeres de Gloria y la exhibición de emprendimientos locales.',
    dateLabel: '20:14 · 16 oct 2026',
    locationNote: 'Escenario institucional',
    photoSrc: '/assets/enhanced/88_bfbcce10.jpeg',
  },
  {
    id: 'in-08',
    plateNumber: 'Lám. 08',
    file: '2.jpeg',
    category: 'comunidad-equipo',
    categoryLabel: 'Comunidad y Equipo',
    title: 'Invitados y líderes en la sala de inauguración',
    caption:
      'Invitados y líderes reunidos en la sala decorada en dorado, negro y palo de rosa para acompañar el nacimiento de la Fundación.',
    dateLabel: '20:10 · 16 oct 2026',
    locationNote: 'Sala principal',
    photoSrc: '/assets/enhanced/2_dcc9ded1.jpeg',
  },
  {
    id: 'in-09',
    plateNumber: 'Lám. 09',
    file: '5.jpeg',
    category: 'comunidad-equipo',
    categoryLabel: 'Comunidad y Equipo',
    title: 'Foto grupal de la jornada inaugural',
    caption:
      'Fotografía grupal de integrantes, familias, vecinos y aliados celebrando la inauguración oficial de Fundación Mujeres de Gloria.',
    dateLabel: '20:09 · 16 oct 2026',
    locationNote: 'Salón de actos',
    photoSrc: '/assets/enhanced/5_4fba0d02.jpeg',
  },
  {
    id: 'in-10',
    plateNumber: 'Lám. 10',
    file: '93.jpeg',
    category: 'comunidad-equipo',
    categoryLabel: 'Comunidad y Equipo',
    title: 'Encuentro fraterno en el salón inaugural',
    caption:
      'Integrantes y asistentes reunidos junto al arco en dorado, negro y palo de rosa, el banner institucional y la muestra de emprendimientos.',
    dateLabel: '20:13 · 16 oct 2026',
    locationNote: 'Salón principal',
    photoSrc: '/assets/enhanced/93_f5181f42.jpeg',
  },
];

export const EMPOWERMENT_DIMENSIONS: EmpowermentDimension[] = [
  {
    num: 1,
    title: 'Social',
    description: 'Tejido comunitario, redes de apoyo y cohesión familiar.',
    iconName: 'users',
    tone: 'rose',
  },
  {
    num: 2,
    title: 'Económico',
    description: 'Emprendimiento, generación de ingresos y economía solidaria.',
    iconName: 'coins',
    tone: 'gold',
  },
  {
    num: 3,
    title: 'Cultural',
    description: 'Identidad, saberes ancestrales y transformación de imaginarios.',
    iconName: 'landmark',
    tone: 'rose',
  },
  {
    num: 4,
    title: 'Jurídico',
    description: 'Defensa de derechos humanos, orientación legal y rutas de atención.',
    iconName: 'scale',
    tone: 'gold',
  },
  {
    num: 5,
    title: 'Educativo',
    description: 'Cursos, diplomados, becas y formación técnica para el trabajo.',
    iconName: 'graduation-cap',
    tone: 'rose',
  },
  {
    num: 6,
    title: 'Espiritual',
    description: 'Fortalecimiento interior, propósito de vida, esperanza y resiliencia.',
    iconName: 'sun',
    tone: 'gold',
  },
  {
    num: 7,
    title: 'Tecnológico',
    description: 'Habilidades digitales, comercio electrónico y plataformas.',
    iconName: 'laptop',
    tone: 'rose',
  },
  {
    num: 8,
    title: 'Gastronómico',
    description: 'Seguridad alimentaria, nutrición y emprendimientos culinarios.',
    iconName: 'utensils',
    tone: 'gold',
  },
  {
    num: 9,
    title: 'Salud',
    description: 'Promoción y prevención de la enfermedad y bienestar psicosocial.',
    iconName: 'heart-pulse',
    tone: 'rose',
  },
  {
    num: 10,
    title: 'Deportivo',
    description: 'Actividad física, recreación saludable e integración comunitaria.',
    iconName: 'trophy',
    tone: 'gold',
  },
  {
    num: 11,
    title: 'Artístico',
    description: 'Expresión creativa, confección, artesanías y manualidades.',
    iconName: 'palette',
    tone: 'rose',
  },
  {
    num: 12,
    title: 'Ciudadano',
    description: 'Liderazgo cívico, participación democrática e incidencia social.',
    iconName: 'megaphone',
    tone: 'gold',
  },
];

export const ACTION_PROGRAMS: ProgramItem[] = [
  {
    key: 'proteccion',
    articleRef: 'Art. 6.4 y 6.5',
    title: '1. Orientación Integral y Protección',
    shortDesc:
      'Acompañamiento espiritual, jurídico, psicosocial y psicológico; prevención, atención y remisión para mujeres y familias víctimas de violencia, trata, desplazamiento o exclusión.',
    footerTag: 'Atención con profesionales habilitados',
    fullBadge: 'Artículo 6° · Numerales 4 y 5',
    fullDesc:
      'Brindamos orientación y acompañamiento espiritual, jurídico, psicosocial, psicológico y social, así como programas de prevención, atención, remisión y acompañamiento a mujeres y familias víctimas de violencia, explotación, trata de personas, discriminación, desplazamiento, abuso o exclusión.',
    benefits: [
      'Acompañamiento espiritual, psicosocial y social humanizado.',
      'Orientación jurídica y psicológica prestada por profesionales e instituciones legalmente habilitadas.',
      'Activación de rutas de protección en articulación con autoridades y entidades competentes.',
      'Atención prioritaria a mujeres cabeza de hogar y familias en situación de vulnerabilidad.',
    ],
  },
  {
    key: 'formacion',
    articleRef: 'Art. 6.2 y 6.14',
    title: '2. Formación para el Trabajo y Educación',
    shortDesc:
      'Cursos, diplomados, talleres, seminarios, foros, habilidades digitales, liderazgo, derechos humanos, ciudadanía y centros de formación comunitaria.',
    footerTag: 'Escuelas y diplomados',
    fullBadge: 'Artículo 6° · Numerales 2 y 14',
    fullDesc:
      'Diseñamos y ejecutamos procesos educativos y centros de formación comunitaria para fortalecer las capacidades técnicas, digitales y ciudadanas de las mujeres.',
    benefits: [
      'Cursos, diplomados, talleres, seminarios, foros, congresos y jornadas de capacitación.',
      'Formación en habilidades digitales, liderazgo, derechos humanos y ciudadanía.',
      'Creación de centros de formación y divulgación de material pedagógico impreso y digital.',
      'Fortalecimiento organizacional para lideresas sociales y comunitarias.',
    ],
  },
  {
    key: 'emprendimiento',
    articleRef: 'Art. 6.3, 6.8 y 6.12',
    title: '3. Emprendimiento y Economía Solidaria',
    shortDesc:
      'Unidades productivas de estampado textil, manualidades, tejido artesanal y pintura decorativa, redes de comercialización, asociaciones, orientación ocupacional e inclusión financiera.',
    footerTag: 'Generación de ingresos',
    fullBadge: 'Artículo 6° · Numerales 3, 8 y 12',
    fullDesc:
      'Impulsamos la autonomía económica y la generación de ingresos lícitos mediante unidades productivas (estampado textil, tejido en crochet, manualidades y pintura decorativa), asociatividad y conexión laboral.',
    coverPhotoSrc: '/assets/enhanced/MANUALIDAD_d363b575.jpeg',
    galleryPhotos: ENTREPRENEURSHIP_PHOTOS.slice(0, 6),
    benefits: [
      'Fomento de emprendimientos individuales y colectivos, asociaciones y cooperativas.',
      'Orientación ocupacional, formación técnica, prácticas e intermediación laboral permitida.',
      'Inclusión financiera responsable sin ejercer actividades reservadas sin autorización.',
      'Ferias, bazares y redes de comercialización cuyos excedentes se destinan 100% al objeto social.',
    ],
  },
  {
    key: 'bienestar',
    articleRef: 'Art. 6.7',
    title: '4. Salud, Seguridad Alimentaria, Arte y Deporte',
    shortDesc:
      'Proyectos de nutrición, seguridad alimentaria, prevención en salud, gastronomía, confección, artesanías, manualidades, deporte y cuidado ambiental.',
    footerTag: 'Bienestar integral',
    fullBadge: 'Artículo 6° · Numeral 7',
    fullDesc:
      'Desarrollamos proyectos integrales orientados al cuidado del cuerpo, la nutrición familiar, la expresión artística y la sostenibilidad ambiental.',
    benefits: [
      'Proyectos de seguridad alimentaria, nutrición y emprendimiento gastronómico.',
      'Jornadas de promoción y prevención de la salud y la enfermedad.',
      'Talleres de confección, artesanías, manualidades y expresiones artísticas.',
      'Actividades físicas, recreación, deporte y cuidado del medio ambiente.',
    ],
  },
  {
    key: 'humanitaria',
    articleRef: 'Art. 6.6',
    title: '5. Gestión Humanitaria, Becas y Apoyos',
    shortDesc:
      'Consecución y entrega transparente de becas, subsidios, ayudas humanitarias, alimentos, vestuario, herramientas, equipos, insumos y transporte.',
    footerTag: 'Reglas transparentes',
    fullBadge: 'Artículo 6° · Numeral 6',
    fullDesc:
      'Gestionamos recursos y ayudas materiales para aliviar condiciones de pobreza o emergencia, garantizando criterios objetivos y transparencia.',
    benefits: [
      'Consecución y asignación de becas educativas y subsidios de apoyo.',
      'Entrega de ayudas humanitarias, alimentos, vestuario y transporte.',
      'Dotación de materiales, herramientas, equipos e insumos para unidades productivas.',
      'Asignación conforme a disponibilidad de recursos y reglas de trazabilidad.',
    ],
  },
  {
    key: 'cooperacion',
    articleRef: 'Art. 6.1, 6.9, 6.10, 6.15 y 6.24',
    title: '6. Proyectos, Investigación y Cooperación',
    shortDesc:
      'Licitaciones, convenios públicos y privados, cooperación nacional e internacional, diagnósticos, caracterizaciones, metodologías y redes de alianza.',
    footerTag: 'Alianzas estratégicas',
    fullBadge: 'Artículo 6° · Numerales 1, 9, 10, 15 y 24',
    fullDesc:
      'Estructuramos proyectos de alto impacto social y establecemos alianzas estratégicas con el sector público, privado y la cooperación internacional.',
    benefits: [
      'Formulación, ejecución, supervisión y auditoría de planes y proyectos de desarrollo humano.',
      'Participación en licitaciones, convocatorias, convenios interadministrativos, consorcios y uniones temporales.',
      'Estudios, diagnósticos, caracterizaciones, encuestas y transferencia de conocimientos.',
      'Redes y cooperación nacional e internacional manteniendo nuestra independencia institucional.',
    ],
  },
];

export const STATUTES_DATA: StatuteItem[] = [
  {
    num: 1,
    cat: 'programas',
    catLabel: 'Programas y Atención',
    text: 'Formular, estructurar, presentar, gestionar, financiar, ejecutar, coordinar, administrar, supervisar, evaluar, hacer seguimiento y auditar programas, planes, proyectos, contratos y convenios sociales, educativos, culturales, ambientales, productivos, comunitarios y de desarrollo humano.',
  },
  {
    num: 2,
    cat: 'programas',
    catLabel: 'Programas y Atención',
    text: 'Diseñar y realizar (proponer - participar) cursos, diplomados, talleres, seminarios, foros, congresos, conferencias, encuentros, campañas, ferias, exposiciones, jornadas de capacitación y procesos de formación para el trabajo, emprendimiento, liderazgo, derechos humanos y ciudadanía, habilidades digitales y fortalecimiento organizacional.',
  },
  {
    num: 3,
    cat: 'emprendimiento',
    catLabel: 'Emprendimiento y Gestión',
    text: 'Promover emprendimientos individuales y colectivos, unidades productivas, redes de comercialización, asociaciones, cooperativas y otras formas lícitas de economía solidaria, sin que la Fundación se convierta por ello en entidad financiera ni ejerza actividades reservadas sin autorización.',
  },
  {
    num: 4,
    cat: 'programas',
    catLabel: 'Programas y Atención',
    text: 'Brindar orientación y acompañamiento espiritual, jurídico, psicosocial, psicológico y social, directamente cuando sea legalmente procedente o mediante profesionales, instituciones habilitadas y redes de atención. Los servicios reservados a profesionales o sujetos a habilitación serán prestados por personas legalmente autorizadas.',
  },
  {
    num: 5,
    cat: 'programas',
    catLabel: 'Programas y Atención',
    text: 'Crear programas de prevención, atención, orientación, remisión y acompañamiento a mujeres y familias víctimas de violencia, explotación, trata de personas, discriminación, desplazamiento, abuso o exclusión, en articulación con las autoridades y entidades competentes.',
  },
  {
    num: 6,
    cat: 'programas',
    catLabel: 'Programas y Atención',
    text: 'Gestionar la consecución de becas, apoyos, subsidios, ayudas humanitarias, alimentos, vestuario, materiales, herramientas, equipos, insumos, transporte y otros beneficios para población destinataria, conforme a los recursos disponibles y reglas transparentes.',
  },
  {
    num: 7,
    cat: 'programas',
    catLabel: 'Programas y Atención',
    text: 'Desarrollar e implementar proyectos de seguridad alimentaria, nutrición, promoción y prevención de la salud y enfermedad, bienestar integral, actividades físicas, recreación, deporte, cultura, arte, confección, artesanías, manualidades, tecnología y cuidado del medio ambiente.',
  },
  {
    num: 8,
    cat: 'emprendimiento',
    catLabel: 'Emprendimiento y Gestión',
    text: 'Promover la empleabilidad, la orientación ocupacional, intermediación permitida (tercerización laboral), formación técnica, prácticas y emprendimiento, inclusión financiera responsable y generación de ingresos, respetando las normas laborales y de intermediación que resulten aplicables.',
  },
  {
    num: 9,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Celebrar contratos y convenios con la Nación, departamentos, municipios, entidades descentralizadas, empresas industriales y comerciales del Estado, organismos de cooperación nacional e internacional, fundaciones, ONG, universidades, empresas, personas naturales y jurídicas, nacionales o extranjeras.',
  },
  {
    num: 10,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Presentarse a invitaciones, convocatorias, concursos, procesos de selección, licitaciones y demás mecanismos de contratación; presentar propuestas y presupuestos; suscribir contratos, convenios interadministrativos cuando legalmente procedan, acuerdos de cooperación, alianzas, consorcios, uniones temporales y otros esquemas permitidos, y designar representantes en ellos.',
  },
  {
    num: 11,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Recibir, administrar y ejecutar recursos provenientes de contratos, convenios, subvenciones, cooperación internacional, donaciones, legados, auxilios, patrocinios, aportes, campañas, eventos y otras fuentes lícitas, respetando la destinación específica impuesta por el aportante y las reglas de trazabilidad y rendición de cuentas.',
  },
  {
    num: 12,
    cat: 'emprendimiento',
    catLabel: 'Emprendimiento y Gestión',
    text: 'Organizar eventos, bazares, rifas y actividades de recaudo cuando estén permitidos y se obtengan previamente las autorizaciones exigibles; producir, adquirir, distribuir y comercializar bienes y servicios relacionados con el objeto, destinando íntegramente los excedentes a los fines de la Fundación.',
  },
  {
    num: 13,
    cat: 'emprendimiento',
    catLabel: 'Emprendimiento y Gestión',
    text: 'Adquirir, recibir, administrar, dar o tomar en arrendamiento, recibir o entregar en comodato, mantener, adecuar, construir, mejorar, gravar y enajenar bienes muebles e inmuebles cuando sea necesario o conveniente para el objeto, con sujeción a las autorizaciones internas establecidas en estos estatutos.',
  },
  {
    num: 14,
    cat: 'emprendimiento',
    catLabel: 'Emprendimiento y Gestión',
    text: 'Crear centros de formación, atención, orientación, emprendimiento, producción, distribución o comercialización; establecer programas y unidades operativas; editar, publicar y divulgar materiales impresos, audiovisuales o digitales; desarrollar plataformas y contenidos tecnológicos.',
  },
  {
    num: 15,
    cat: 'emprendimiento',
    catLabel: 'Emprendimiento y Gestión',
    text: 'Realizar estudios, diagnósticos, investigaciones, caracterizaciones, encuestas y evaluaciones; producir informes, documentos, metodologías y material pedagógico; celebrar convenios de práctica, investigación, voluntariado y transferencia de conocimientos.',
  },
  {
    num: 16,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Contratar y subcontratar servicios profesionales, técnicos, administrativos, logísticos, de transporte, alimentación, alojamiento, comunicaciones, tecnología, construcción, mantenimiento, auditoría y demás servicios requeridos, conforme a la ley.',
  },
  {
    num: 17,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Contratar trabajadores, prestadores de servicios, asesores, consultores, voluntarios y proveedores; establecer remuneraciones y condiciones contractuales con cargo al presupuesto, observando la legislación laboral, de seguridad social y contratación aplicable.',
  },
  {
    num: 18,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Constituir o participar en otras personas jurídicas o vehículos asociativos permitidos por la ley, así como adquirir participaciones o derechos en entidades cuya actividad sea compatible con el objeto fundacional, previa autorización del órgano competente cuando se trate de decisiones estratégicas o compromisos patrimoniales relevantes.',
  },
  {
    num: 19,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Celebrar actos y contratos civiles, comerciales, laborales, administrativos, financieros y de cooperación que sean lícitos y conexos con el objeto, incluidos mandatos, prestación de servicios, suministro, compraventa, arrendamiento, comodato, seguros, transporte, licencias de uso, propiedad intelectual y acuerdos de confidencialidad.',
  },
  {
    num: 20,
    cat: 'gobernanza',
    catLabel: 'Gobernanza y Transparencia',
    text: 'Gestionar créditos o financiación institucional, celebrar mutuos y otorgar garantías exclusivamente para obligaciones propias de la Fundación y relacionadas con su objeto, cuando ello sea legal y financieramente conveniente. No se garantizarán obligaciones personales de fundadores, administradores, asociados o terceros, salvo autorización expresa de la Asamblea, justificación documentada y compatibilidad con la ley.',
  },
  {
    num: 21,
    cat: 'gobernanza',
    catLabel: 'Gobernanza y Transparencia',
    text: 'Adelantar gestiones ante cámaras de comercio, DIAN, autoridades tributarias, alcaldías, gobernaciones, ministerios, entidades de inspección, vigilancia y control, entidades bancarias, notarías, oficinas de registro, autoridades judiciales y administrativas, y cualquier entidad pública o privada.',
  },
  {
    num: 22,
    cat: 'gobernanza',
    catLabel: 'Gobernanza y Transparencia',
    text: 'Presentar peticiones, reclamaciones, recursos y solicitudes; comparecer en actuaciones administrativas y judiciales; conciliar, transigir, desistir, recibir pagos, otorgar poderes y ejercer las acciones necesarias para proteger los derechos e intereses de la Fundación, dentro de los límites legales.',
  },
  {
    num: 23,
    cat: 'gobernanza',
    catLabel: 'Gobernanza y Transparencia',
    text: 'Implementar políticas de transparencia, ética, prevención de corrupción, lavado de activos y financiación del terrorismo, protección de datos personales, seguridad y salud en el trabajo, archivo, gestión documental, prevención del acoso y demás sistemas exigibles o razonables según la actividad y tamaño de la Fundación.',
  },
  {
    num: 24,
    cat: 'alianzas',
    catLabel: 'Alianzas y Contratación',
    text: 'Promover redes, alianzas y cooperación nacional e internacional para fortalecer los derechos, capacidades y oportunidades de mujeres y familias, sin comprometer la autonomía, el patrimonio ni la independencia institucional.',
  },
  {
    num: 25,
    cat: 'gobernanza',
    catLabel: 'Gobernanza y Transparencia',
    text: 'Realizar cualquier otra actividad lícita, complementaria o conexa que facilite el cumplimiento del objeto social, siempre que no implique distribución de excedentes ni ejercicio de actividades reguladas sin autorización.',
  },
];
