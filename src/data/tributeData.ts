export type MessageCategory = 'inspiracion' | 'estudio' | 'metas';

export interface TributeMessage {
  id: string;
  title: string;
  category: MessageCategory;
  signature: string;
  body: string;
}

export interface PersonalChapter {
  id: 'dedicacion' | 'estudio' | 'futuro';
  label: string;
  title: string;
  paragraphs: string[];
  highlightQuote: string;
}

export interface StageWish {
  id: string;
  title: string;
  subtitle: string;
  note: string;
}

export const HERO_MILESTONES = [
  {
    value: '2026',
    label: 'Promoción celebrada',
    detail: 'Un logro con sello propio',
  },
  {
    value: '100%',
    label: 'Vocación y entrega',
    detail: 'Por cada meta conquistada',
  },
  {
    value: '01',
    label: 'Título alcanzado',
    detail: 'El impulso para seguir creciendo',
  },
  {
    value: '∞',
    label: 'Conocimiento por delante',
    detail: 'Nunca dejes de aprender',
  },
];

export const PERSONAL_CHAPTERS: PersonalChapter[] = [
  {
    id: 'dedicacion',
    label: 'Tu esfuerzo',
    title: 'La elegancia de quien nunca se rinde',
    paragraphs: [
      'Querida Tami: alcanzar este título es la prueba más clara de lo que eres capaz de construir cuando combinas inteligencia, constancia y corazón. Detrás de este día hay horas de lectura, noches de estudio profundo y una determinación serena que merece ser celebrada.',
      'Hoy recoges el fruto de tu disciplina con la frente en alto. Disfruta cada instante de esta graduación porque cada paso te lo ganaste con mérito propio.'
    ],
    highlightQuote: '“La verdadera grandeza de un logro está en la persona en la que te conviertes mientras estudias para alcanzarlo.”'
  },
  {
    id: 'estudio',
    label: 'Seguir estudiando',
    title: 'Que nunca se apague tu curiosidad por aprender',
    paragraphs: [
      'Graduarte no significa cerrar los libros; significa abrir la puerta a preguntas más apasionantes, especializaciones más profundas y desafíos intelectuales a la altura de tu talento. Tienes una mente brillante y una capacidad enorme para seguir formándote.',
      'Sigue estudiando, investigando y perfeccionando lo que amas. Cada nuevo curso, posgrado o proyecto será una oportunidad más para demostrar hasta dónde puedes llegar.'
    ],
    highlightQuote: '“El diploma de hoy no es el techo de tu camino, sino el cimiento firme sobre el que seguirás construyendo tu saber.”'
  },
  {
    id: 'futuro',
    label: 'Nuevas metas',
    title: 'Un horizonte lleno de excelencia y logros',
    paragraphs: [
      'Lo que viene ahora es una etapa luminosa donde tu preparación hablará por ti. Que nunca te falte el entusiasmo por descubrir cosas nuevas, la valentía de aspirar siempre a más y la satisfacción de ver cómo tus ideas transforman el mundo.',
      'Recibe este pequeño homenaje con todo aprecio: que este sea solo el primero de muchos títulos y celebraciones en tu vida.'
    ],
    highlightQuote: '“Brindamos por todo lo que ya dominas y por todo lo extraordinario que aún estás por aprender.”'
  }
];

export const INITIAL_MESSAGES: TributeMessage[] = [
  {
    id: 'msg-1',
    title: 'El valor de tu constancia',
    category: 'inspiracion',
    signature: 'Reflexión de graduación',
    body: 'Tami, cada hora de estudio silencioso, cada página subrayada y cada meta exigente hoy se transforman en orgullo. Que este triunfo te recuerde siempre que no hay límite que resista a tu disciplina.'
  },
  {
    id: 'msg-2',
    title: 'Sigue cultivando tu mente',
    category: 'estudio',
    signature: 'Para tu próxima etapa',
    body: 'Que este diploma sea apenas el comienzo de una vida llena de aprendizaje continuo. Sigue estudiando con esa misma pasión, buscando nuevos conocimientos, maestrías y retos que despierten lo mejor de ti.'
  },
  {
    id: 'msg-3',
    title: 'La curiosidad como brújula',
    category: 'estudio',
    signature: 'Inspiración académica',
    body: 'El mundo siempre necesita personas preparadas, sensibles y brillantes como tú. Nunca pierdas las ganas de preguntar, leer, prepararte más y superarte cada día.'
  },
  {
    id: 'msg-4',
    title: 'Por todo lo que viene',
    category: 'metas',
    signature: 'De parte de un buen amigo',
    body: 'Celebra en grande este paso tan merecido, descansa un momento y luego vuelve a apuntar alto. Te esperan grandes aprendizajes, nuevos títulos y éxitos inmensos. Con todo aprecio y admiración, de parte de un buen amigo.'
  }
];

export const STAGE_WISHES: StageWish[] = [
  {
    id: 'wish-estudios',
    title: 'Nuevos grados y aprendizajes',
    subtitle: 'Formación continua',
    note: 'Que tu amor por el estudio te lleve pronto a nuevas especializaciones, lecturas fascinantes y conquistas académicas.'
  },
  {
    id: 'wish-proyectos',
    title: 'Proyectos a tu altura',
    subtitle: 'Excelencia profesional',
    note: 'Que cada puerta que se abra reconozca tu preparación, tu criterio y el talento único que pones en tu trabajo.'
  },
  {
    id: 'wish-viajes',
    title: 'Horizontes sin fronteras',
    subtitle: 'Mundo por descubrir',
    note: 'Que el conocimiento y la vocación te lleven a conocer lugares increíbles, culturas nuevas y grandes oportunidades.'
  },
  {
    id: 'wish-plenitud',
    title: 'Éxito con serenidad',
    subtitle: 'Equilibrio y alegría',
    note: 'Que sigas creciendo sin perder nunca la paz, la sonrisa ni la ilusión de superarte cada día. De parte de un buen amigo.'
  }
];
